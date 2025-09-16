import { Request, Response } from 'express';
import moment from 'moment';
import { AppDataSource } from '../db';
import { Order, Product, User } from '../entity';
import redisClient from '../redis-client';
import blogService from '../services/blog.service';
import brandService from '../services/brand.service';
import categoryService from '../services/category.service';
import collectionService from '../services/collection.service';
import configService from '../services/config.service';
import menuService from '../services/menu.service';
import productService from '../services/product.service';
import testimonialService from '../services/testimonial.service';
import catchAsync from '../utils/catchAsync';
import { IsNull } from 'typeorm';

const getDashboardStats = catchAsync(async (req: Request, res: Response) => {
  const orderRepo = AppDataSource.getRepository(Order);
  const productRepo = AppDataSource.getRepository(Product);
  const userRepo = AppDataSource.getRepository(User);

  const startOfToday = moment().startOf('day').toDate();
  const startOfWeek = moment().startOf('week').toDate();
  const startOfMonth = moment().startOf('month').toDate();
  const lastMonthStart = moment().subtract(1, 'month').startOf('month').toDate();
  const lastMonthEnd = moment().subtract(1, 'month').endOf('month').toDate();

  const [salesData, orderStats, avgOrderValue, customerStats, ordersPerCustomer, productStats, topProducts] =
    await Promise.all([
      orderRepo
        .createQueryBuilder('o')
        .select([
          `SUM(CASE WHEN o.createdAt >= :today THEN o.paidTotal ELSE 0 END) AS "revenueToday"`,
          `SUM(CASE WHEN o.createdAt >= :month THEN o.paidTotal ELSE 0 END) AS "revenueMonth"`,
          `SUM(CASE WHEN o.createdAt BETWEEN :lastMonthStart AND :lastMonthEnd THEN o.paidTotal ELSE 0 END) AS "revenueLastMonth"`,
        ])
        .setParameters({
          today: startOfToday.toISOString(), // ✅ make sure they’re strings
          month: startOfMonth.toISOString(),
          lastMonthStart: lastMonthStart.toISOString(),
          lastMonthEnd: lastMonthEnd.toISOString(),
        })
        .getRawOne(),

      await orderRepo
        .createQueryBuilder('order')
        .leftJoin('order.orderStatus', 'status')
        .select([
          `SUM(CASE WHEN order.createdAt >= :today THEN 1 ELSE 0 END) AS "totalToday"`,
          `SUM(CASE WHEN order.createdAt >= :month THEN 1 ELSE 0 END) AS "totalMonth"`,
          `SUM(CASE WHEN status.name = 'order-pending' THEN 1 ELSE 0 END) AS "pending"`,
          `SUM(CASE WHEN status.name = 'order-completed' THEN 1 ELSE 0 END) AS "delivered"`,
          `SUM(CASE WHEN status.name = 'order-cancelled' THEN 1 ELSE 0 END) AS "cancelled"`,
        ])
        .setParameters({
          today: startOfToday.toISOString(),
          month: startOfMonth.toISOString(),
        })
        .getRawOne(),

      orderRepo.createQueryBuilder('order').select('AVG(order.paidTotal)', 'avg').getRawOne(),

      userRepo
        .createQueryBuilder('user')
        .select([`COUNT(*) AS total`, `COUNT(CASE WHEN user.createdAt >= :month THEN 1 END) AS newThisMonth`])
        .setParameter('month', startOfMonth)
        .where('user.role = :role', { role: 'user' })
        .getRawOne(),

      orderRepo
        .createQueryBuilder('order')
        .select('order.customer', 'customerId')
        .addSelect('COUNT(order.id)', 'orderCount')
        .groupBy('order.customer')
        .getRawMany(),

      productRepo
        .createQueryBuilder('product')
        .select(['COUNT(*) AS total', 'COUNT(CASE WHEN product.quantity = 0 THEN 1 END) AS outOfStock'])
        .getRawOne(),

      productRepo
        .createQueryBuilder('product')
        .leftJoin('product.orderItems', 'item')
        .leftJoin('item.order', 'order') // ✅ join order from orderItems
        .leftJoin('order.orderStatus', 'status') // ✅ join orderStatus from order
        .select('product.id', 'id')
        .addSelect('product.name', 'name')
        .addSelect("COALESCE(SUM(CASE WHEN status.name = 'order-completed' THEN item.quantity ELSE 0 END), 0)", 'sold')
        .groupBy('product.id')
        .addGroupBy('product.name')
        .orderBy('sold', 'DESC')
        .limit(5)
        .getRawMany(),
    ]);

  const revenueGrowth =
    ((parseFloat(salesData.revenueMonth || 0) - parseFloat(salesData.revenueLastMonth || 0)) /
      parseFloat(salesData.revenueLastMonth || 1)) *
    100;

  const totalCustomers = ordersPerCustomer.length;
  const totalOrders = ordersPerCustomer.reduce((sum, row) => sum + parseInt(row.orderCount, 10), 0);
  const avgOrdersPerCustomer = totalCustomers > 0 ? totalOrders / totalCustomers : 0;

  res.json({
    sales: {
      totalRevenueToday: parseFloat(salesData.revenueToday || 0),
      totalRevenueMonth: parseFloat(salesData.revenueMonth || 0),
      totalRevenueLastMonth: parseFloat(salesData.revenueLastMonth || 0),
      revenueGrowth: parseFloat(revenueGrowth.toFixed(2)),
      averageOrderValue: parseFloat(avgOrderValue.avg || 0),
      refundRate: 0,
      grossProfit: 0,
    },
    orders: {
      totalToday: parseInt(orderStats.totalToday),
      totalMonth: parseInt(orderStats.totalMonth),
      cancelledOrders: parseInt(orderStats.cancelled),
      pendingOrders: parseInt(orderStats.pending),
      deliveredOrders: parseInt(orderStats.delivered),
      fulfillmentRate: parseInt(orderStats.delivered) / (parseInt(orderStats.totalMonth) || 1),
    },
    customers: {
      total: parseInt(customerStats.total),
      newThisMonth: parseInt(customerStats.newThisMonth),
      avgOrdersPerCustomer: avgOrdersPerCustomer,
      churnRate: 0,
    },
    products: {
      total: parseInt(productStats.total),
      outOfStock: parseInt(productStats.outOfStock),
      topSelling: topProducts,
      lowInventory: 0,
      returnRate: 0,
    },
    performance: {
      conversionRate: 2.3,
      traffic: {
        totalVisitors: 10234,
        uniqueVisitors: 8230,
      },
      bounceRate: 47.6,
      avgTimeOnSite: '3m 12s',
    },
  });
});

const getShopDashboard = catchAsync(async (req: Request, res: Response) => {
  const cacheKey = 'dashboard_shop';
  const cachedResult = await redisClient.get(cacheKey);

  if (cachedResult) {
    const result = JSON.parse(cachedResult);
    res.send({ data: result, message: 'shop dashboard', cache: true });
    return;
  }

  // Execute all promises in parallel
  const results = await Promise.allSettled([
    productService.getProducts({ isPublished: true }, { limit: 10, page: 1 }, req.user?.id),
    testimonialService.getTestimonials({ isPublished: true }, { limit: 10, page: 1 }),
    productService.getProducts({ isPublished: true, status: 'new' }, { limit: 10, page: 1 }, req.user?.id),
    collectionService.getCollections({ type: 'expert' }, { limit: 10, page: 1 }),
    collectionService.getCollections({ type: 'discover' }, { limit: 10, page: 1 }),
    productService.topSelling(),
    configService.getConfig(),
    menuService.getMenus({ parent: IsNull(); }, { limit: 10, page: 1 }),
    blogService.getBlogs({ isPublished: true }, { limit: 10, page: 1 }),
    categoryService.getCategorys({}, { limit: 50, page: 1 }),
    brandService.getBrands({}, { limit: 50, page: 1 }),
  ]);

  // Extract values from promises, provide fallbacks for rejected promises
  const [
    products,
    testimonials,
    newProducts,
    expertProducts,
    discoverProducts,
    topSelling,
    config,
    menus,
    blogs,
    categories,
    brands,
  ] = results.map((result) => (result.status === 'fulfilled' ? result.value : null));

  const result = {
    products: products || {},
    testimonials: testimonials || {},
    newProducts: newProducts || {},
    expertProducts: expertProducts || {},
    discoverProducts: discoverProducts || {},
    topSelling: topSelling || {},
    config: config || {},
    menus: menus || {},
    blogs: blogs || {},
    categories: categories || {},
    brands: brands || {},
  };

  // Cache the result for 60 seconds
  await redisClient.set(cacheKey, JSON.stringify(result), { EX: 60 });

  res.json({
    data: result,
    message: 'shop dashboard',
    cache: false,
  });
});

export default {
  getDashboardStats,
  getShopDashboard,
};
