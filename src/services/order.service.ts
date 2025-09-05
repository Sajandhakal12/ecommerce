import { status as httpStatus } from 'http-status';
import { Coupon, Order, OrderItem, OrderStatus, Product } from '../entity';
import ApiError from '../utils/ApiError';
import { IOrder, OrderStatusType } from '../interfaces';
import { AppDataSource } from '../db';
import { IsNull, Not, ObjectLiteral } from 'typeorm';

/**
 * Query for order
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getOrders = async (
  filter: any,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const orderRepository = AppDataSource.getRepository(Order);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  }
  const [orders, total] = await orderRepository.findAndCount({
    where: {
      ...filter,
      orderItems: {
        id: Not(IsNull()), // only orders with at least one item
      },
    },
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
    relations: [
      'customer',
      'orderItems.product',
      'orderItems.product.reviews',
      'orderItems.product.reviews.user',
      'orderStatus',
      'vendor',
    ],
  });

  // ✅ If customerId is given, filter reviews in memory
  if (filter?.customer?.id) {
    orders.forEach((order) => {
      order.orderItems.forEach((item) => {
        if (item.product && item.product.reviews) {
          item.product.reviews = item.product.reviews.filter((review) => review?.user?.id === filter?.customer?.id);
        }
      });
    });
  }
  return {
    results: orders,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

const toNum = (v: unknown): number => (typeof v === 'number' ? v : Number.parseFloat((v as any) ?? '0') || 0);

const trunc2 = (n: number) => Math.trunc(n * 100) / 100;
/**
 * Create a Order
 * @param {Object} orderBody
 * @returns {Promise<Order>}
 */
const createOrder = async (orderBody: any): Promise<IOrder> => {
  const orderRepository = AppDataSource.getRepository(Order);
  // const orderItemRepository = AppDataSource.getRepository(OrderItem);
  const productRepository = AppDataSource.getRepository(Product);
  const orderStatusRepository = AppDataSource.getRepository(OrderStatus);
  const couponRepository = AppDataSource.getRepository(Coupon);
  const order = new Order();

  let totalAmount = 0;
  let discountAmount = 0;
  let finalAmount = 0;
  let orderItems = [];
  for (const item of orderBody.orderItems || []) {
    const product = await productRepository.findOne({ where: { id: item.productId } });

    if (!product) {
      continue;
    }

    const productTotal = product.salePrice * (item.quantity || 1);
    totalAmount += productTotal;

    const orderItem = new OrderItem();
    orderItem.order = order.id;
    orderItem.variation = item.variation;
    orderItem.product = product;
    orderItem.quantity = item.quantity || 1;
    orderItem.unitPrice = product.salePrice || 0;
    orderItem.total = productTotal;
    orderItems.push(orderItem);
  }
  orderBody.orderItems = orderItems;
  // await Promise.all(orderItems);
  // orderBody.orderItems = orderItems;

  // Apply coupon discount if provided
  if (orderBody.coupon) {
    const now = new Date();
    const coupon = await couponRepository.findOne({ where: { id: orderBody.coupon } });

    if (coupon) {
      const activeFrom = coupon.activeFrom ? new Date(coupon.activeFrom as any) : undefined;
      const expiresAt = coupon.expiresAt ? new Date(coupon.expiresAt as any) : undefined;

      if (activeFrom && now < activeFrom) throw new Error('COUPON_NOT_ACTIVE_YET');
      if (expiresAt && now > expiresAt) throw new Error('COUPON_EXPIRED');

      // 2) Numeric fields (your schema stores DECIMAL as strings like "5.00")
      const minPurchaseAmount = toNum(coupon.minPurchaseAmount); // "5.00" -> 5
      const maxPurchaseAmount = toNum(coupon.maxPurchaseAmount); // "0.00" -> 0 (no cap)
      const fixedAmount = toNum(coupon.discountAmount); // "5.00"
      const percent = toNum(coupon.discountPercentage); // "0.00"
      const maxUsage = toNum(coupon.maxUsage) || null;
      const maxUsagePerUser = toNum(coupon.maxUsagePerUser) || null;

      // 3) Purchase amount constraints
      if (minPurchaseAmount > 0 && totalAmount < minPurchaseAmount) {
      } else if (maxPurchaseAmount > 0 && totalAmount > maxPurchaseAmount) {
      } else {
        // // 4) Usage limits (adjust WHERE to match your schema for “count as used”)
        // // Example: count only orders that actually used this coupon and are not cancelled.
        // const totalUsed = await orderRepository.count({
        //   where: {
        //     coupon: { id: coupon.id },
        //     // Example if you keep a simple status column on Order:
        //     // status: In(["order-pending","order-completed","order-success"])
        //     // If you store statuses in a separate OrderStatus table, switch to QueryBuilder to count latest status only.
        //   },
        // });
        // if (maxUsage && totalUsed >= maxUsage) throw new Error('COUPON_GLOBAL_USAGE_LIMIT_REACHED');

        // const userUsed = await orderRepository.count({
        //   where: {
        //     coupon: { id: coupon.id },
        //     customer: { id: customerId },
        //     // Same status consideration as above
        //   },
        // });
        // if (maxUsagePerUser && userUsed >= maxUsagePerUser) {
        //   throw new Error('COUPON_USER_USAGE_LIMIT_REACHED');
        // }

        // 5) Calculate discount
        // Priority: fixed amount if > 0, else percentage if > 0
        if (fixedAmount > 0) {
          discountAmount = fixedAmount;
        } else if (percent > 0) {
          discountAmount = (totalAmount * percent) / 100;
        }

        // Clamp to not exceed total and truncate to 2 decimals (no rounding)
        discountAmount = Math.min(discountAmount, totalAmount);
        discountAmount = trunc2(discountAmount);
      }
    }
  }

  // Final amount calculation
  finalAmount = totalAmount - discountAmount + (orderBody.deliveryFee || 0);
  order.amount = finalAmount;
  order.paidTotal = 0;
  order.discount = discountAmount;

  if (orderBody.orderStatus) {
    const orderStatus = new OrderStatus();
    orderStatus.name = orderBody.orderStatus;
    orderStatus.order = order.id;
    await orderStatusRepository.save(orderStatus);
    order.orderStatus = [orderStatus];
    delete orderBody.orderStatus;
  } else {
    delete orderBody.orderStatus;
  }

  Object.assign(order, orderBody);
  const savedOrder = await orderRepository.save(order);

  const orderWithCustomer = await orderRepository.findOne({
    where: { id: savedOrder.id },
    relations: ['customer', 'orderItems.product', 'orderStatus'], // <- populate
  });

  return orderWithCustomer;
};

/**
 * Get Order by id
 * @param {ObjectId} id
 * @returns {Promise<Order>}
 */
const getOrderById = async (id: number, customerId?: number): Promise<Order> => {
  const orderRepository = AppDataSource.getRepository(Order);
  const filter: any = { id };
  if (customerId) filter.customer = customerId;
  const order = await orderRepository.findOne({
    where: filter,
    relations: ['customer', 'orderItems.product', 'orderStatus', 'vendor'],
  });
  return order;
};

/**
 * Update Order by id
 * @param {ObjectId} OrderId
 * @param {Object} updateBody
 * @returns {Promise<Order>}
 */
const updateOrderById = async (orderId: number, updateBody: any, customerId?: number): Promise<IOrder> => {
  const orderRepository = AppDataSource.getRepository(Order);
  const orderStatusRepository = AppDataSource.getRepository(OrderStatus);
  const productRepository = AppDataSource.getRepository(Product);

  const filter: any = { id: orderId };
  if (customerId) filter.customer = customerId;

  const order = await orderRepository.findOne({
    where: filter,
    relations: ['orderStatus', 'orderItems.product', 'customer'],
  });

  if (!order) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Order not found!');
  }

  // Check if status is changing to COMPLETED
  const isChangingToCompleted = updateBody.orderStatus === OrderStatusType.COMPLETED;
  const wasPreviouslyCompleted = order.orderStatus?.some((status) => status.name === OrderStatusType.COMPLETED);

  if (updateBody.orderStatus) {
    const orderStatus = new OrderStatus();
    orderStatus.name = updateBody.orderStatus;
    orderStatus.order = order.id;
    await orderStatusRepository.save(orderStatus);

    if (!order.orderStatus) order.orderStatus = [];
    order.orderStatus.push(orderStatus);

    // Decrease product quantities when status changes to COMPLETED
    if (isChangingToCompleted && !wasPreviouslyCompleted && order.orderItems) {
      for (const orderProduct of order.orderItems as any) {
        const product = await productRepository.findOne({
          where: { id: orderProduct.product.id },
        });

        if (product) {
          if (product.quantity < orderProduct.quantity) {
            throw new ApiError(
              httpStatus.BAD_REQUEST,
              `Insufficient stock for product: ${product.name}. Available: ${product.quantity}, Requested: ${orderProduct.quantity}`,
            );
          }

          product.quantity -= orderProduct.quantity;

          await productRepository.save(product);
        }
      }
    }

    delete updateBody.orderStatus;
  } else {
    delete updateBody.orderStatus;
  }

  Object.assign(order, updateBody);
  const savedOrder = await orderRepository.save(order);
  return savedOrder;
};

/**
 * Delete order by id
 * @param {ObjectId} orderId
 * @returns {Promise<ANM>}
 */
const deleteOrderById = async (orderId: number, customerId?: number) => {
  const orderRepository = AppDataSource.getRepository(Order);

  const filter: any = { id: orderId };
  if (customerId) filter.customer = customerId;
  const order = await orderRepository.findOne({
    where: filter,
  });
  if (!order) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Order not found');
  }
  await orderRepository.remove(order);
  return order;
};

export default {
  getOrders,
  createOrder,
  getOrderById,
  updateOrderById,
  deleteOrderById,
};
