import { status as httpStatus } from 'http-status';
import { IsNull, Not, ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Area, Coupon, Order, OrderItem, OrderStatus, Product } from '../entity';
import { IOrder, OrderStatusType } from '../interfaces';
import ApiError from '../utils/ApiError';
import { toNum, trunc2 } from '../utils/methods';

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
  } else {
    order = { createdAt: 'DESC' } as any;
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
      order.orderStatus = order.orderStatus?.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime()) || [];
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

/**
 * Create a Order
 * @param {Object} orderBody
 * @returns {Promise<Order>}
 */
const createOrder = async (orderBody: any): Promise<IOrder> => {
  const orderRepository = AppDataSource.getRepository(Order);
  const productRepository = AppDataSource.getRepository(Product);
  const orderStatusRepository = AppDataSource.getRepository(OrderStatus);
  const couponRepository = AppDataSource.getRepository(Coupon);
  const areaRepository = AppDataSource.getRepository(Area);
  const order = new Order();

  let totalAmount = 0;
  let discountAmount = 0;
  let finalAmount = 0;
  let orderItems = [];
  let deliveryFee = 0;

  // Process each order item with variation price adjustments
  for (const item of orderBody.orderItems || []) {
    const product = await productRepository.findOne({
      where: { id: item.product },
    });

    if (product) {
      // Calculate base price (use salePrice if available, otherwise regular price)
      let basePrice = +product.salePrice || +product.price || 0;

      // Apply variation price adjustments if variation is specified
      let variationAdjustment = 0;

      if (item.variation && product.variation) {
        const variationData = item.variation as { [key: string]: string };

        // Loop through each variation attribute in the product
        for (const productVariation of product.variation) {
          const attribute = productVariation.attribute;

          // Check if this variation attribute exists in the order item
          if (variationData[attribute]) {
            const selectedValue = variationData[attribute];

            // Find the matching option within this variation
            const variationOption = productVariation.options.find((opt: any) => opt.value === selectedValue);

            // Apply price adjustment from the variation option
            if (variationOption) {
              // Use salePriceAdjustment if available, otherwise priceAdjustment
              variationAdjustment += parseFloat(
                variationOption.salePriceAdjustment?.toString() || variationOption.priceAdjustment?.toString() || '0',
              );
            }
          }
        }
      }

      // Calculate final unit price with variation adjustment
      const unitPrice = basePrice + variationAdjustment;

      // Calculate total for this item
      const productTotal = unitPrice * (item.quantity || 1);
      totalAmount += productTotal;

      // Create order item
      const orderItem = new OrderItem();
      orderItem.order = order.id;
      orderItem.variation = item.variation; // Store the complete variation object
      orderItem.product = product;
      orderItem.quantity = item.quantity || 1;
      orderItem.unitPrice = unitPrice; // Store the adjusted unit price
      orderItem.basePrice = basePrice; // Store the base price for reference
      orderItem.variationAdjustment = variationAdjustment; // Store the adjustment amount
      orderItem.total = productTotal;

      orderItems.push(orderItem);
    }
  }

  orderBody.orderItems = orderItems;

  // Calculate delivery fee based on area
  if (orderBody.area) {
    const area = await areaRepository.findOne({
      where: { id: orderBody.area },
      relations: ['city'],
    });

    if (area) {
      deliveryFee = +area.deliveryFee || 0;
    }
    orderBody.area = { id: orderBody.area };
    orderBody.city = { id: orderBody.city };
  }

  // Apply coupon discount if provided
  if (orderBody.coupon) {
    const now = new Date();
    const coupon = await couponRepository.findOne({ where: { id: orderBody.coupon } });

    if (coupon) {
      const activeFrom = coupon.activeFrom ? new Date(coupon.activeFrom as any) : undefined;
      const expiresAt = coupon.expiresAt ? new Date(coupon.expiresAt as any) : undefined;

      if (activeFrom && now < activeFrom) throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon not active yet');
      if (expiresAt && now > expiresAt) throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon has already expired');

      // Convert string amounts to numbers
      const minPurchaseAmount = toNum(coupon.minPurchaseAmount);
      const maxPurchaseAmount = toNum(coupon.maxPurchaseAmount);
      const fixedAmount = toNum(coupon.discountAmount);
      const percent = toNum(coupon.discountPercentage);
      const maxUsage = toNum(coupon.maxUsage) || null;
      const maxUsagePerUser = toNum(coupon.maxUsagePerUser) || null;

      // Check purchase amount constraints
      if (minPurchaseAmount > 0 && totalAmount < minPurchaseAmount) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon minimum purchase amount not met');
      } else if (maxPurchaseAmount > 0 && totalAmount > maxPurchaseAmount) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon maximum purchase amount exceeded');
      } else {
        // Check usage limits
        const totalUsed = await orderRepository.count({
          where: {
            coupon: coupon.id as any,
          },
        });
        if (maxUsage && totalUsed >= maxUsage) throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon use limit exceeded');

        if (orderBody.customer && maxUsagePerUser) {
          const userUsed = await orderRepository.count({
            where: {
              coupon: coupon.id as any,
              customer: { id: orderBody.customer } as any,
            },
          });

          if (maxUsagePerUser && userUsed >= maxUsagePerUser) {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon user limit exceeded');
          }
        }

        // Calculate discount amount
        if (fixedAmount > 0) {
          discountAmount = fixedAmount;
        } else if (percent > 0) {
          discountAmount = (totalAmount * percent) / 100;
        }

        // Clamp discount to not exceed total amount
        discountAmount = Math.min(discountAmount, totalAmount);
        discountAmount = trunc2(discountAmount);
      }
    }
  }

  // Final amount calculation
  finalAmount = totalAmount - discountAmount + deliveryFee;

  // Set order amounts
  order.amount = finalAmount;
  order.paidTotal = 0;
  order.discount = discountAmount;
  order.deliveryFee = deliveryFee;

  // Remove fields that shouldn't be directly assigned
  delete orderBody.amount;
  delete orderBody.discount;
  delete orderBody.deliveryFee;
  delete orderBody.subtotal;

  // Handle order status
  if (orderBody.orderStatus) {
    const orderStatus = new OrderStatus();
    orderStatus.name = orderBody.orderStatus;
    orderStatus.order = order.id;
    await orderStatusRepository.save(orderStatus);
    order.orderStatus = [orderStatus];
    delete orderBody.orderStatus;
  }

  // Assign other order properties
  Object.assign(order, orderBody);

  // Save order items along with the order
  order.orderItems = orderItems;

  const savedOrder = await orderRepository.save(order);

  // Return the complete order with relations
  const orderWithRelations = await orderRepository.findOne({
    where: { id: savedOrder.id },
    relations: ['customer', 'orderItems.product', 'orderStatus', 'city', 'area', 'orderItems'],
  });

  return orderWithRelations;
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
    relations: ['customer', 'orderItems.product', 'orderStatus', 'vendor', 'city', 'area'],
  });
  order.orderStatus = order.orderStatus?.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime()) || [];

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
        }

        const hasVariations = orderProduct.variation && Object.keys(orderProduct.variation).length > 0;

        if (hasVariations) {
          // --- LOGIC FOR PRODUCTS WITH VARIATIONS ---
          const variationInventoryIndex = product.variationQuantity.findIndex((inv) => {
            const orderAttrs = orderProduct.variation;
            const inventoryAttrs = inv.attributes;
            const orderKeys = Object.keys(orderAttrs);
            const inventoryKeys = Object.keys(inventoryAttrs);

            if (orderKeys.length !== inventoryKeys.length) return false;

            return orderKeys.every((key) => inventoryAttrs.hasOwnProperty(key) && orderAttrs[key] === inventoryAttrs[key]);
          });

          if (variationInventoryIndex === -1) {
          } else {
            const variationInventory = product.variationQuantity[variationInventoryIndex];
            console.log(variationInventory, 'variationInventory');

            if (!variationInventory) {
              // const variationName = Object.values(orderProduct.variation).join(' / ');
              // throw new ApiError(
              //   httpStatus.BAD_REQUEST,
              //   `Inventory not found for variation [${variationName}] of product: ${product.name}.`,
              // );
              // continue;
            }

            if (variationInventory.quantity) {
              if (variationInventory.quantity < orderProduct.quantity) {
                // const variationName = Object.values(orderProduct.variation).join(' / ');
                // throw new ApiError(
                //   httpStatus.BAD_REQUEST,
                //   `Insufficient stock for ${product.name} (${variationName} ). Available: ${variationInventory.quantity}, Requested: ${orderProduct.quantity}`,
                // );
                // continue;
              } else
                product.variationQuantity[variationInventoryIndex].quantity =
                  +variationInventory.quantity - +orderProduct.quantity;
            }
          }
        }
        await productRepository.save(product);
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
