"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const db_1 = require("../db");
const entity_1 = require("../entity");
const interfaces_1 = require("../interfaces");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const methods_1 = require("../utils/methods");
/**
 * Query for order
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getOrders = async (filter, options) => {
    const orderRepository = db_1.AppDataSource.getRepository(entity_1.Order);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [orders, total] = await orderRepository.findAndCount({
        where: {
            ...filter,
            orderItems: {
                id: (0, typeorm_1.Not)((0, typeorm_1.IsNull)()), // only orders with at least one item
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
const createOrder = async (orderBody) => {
    const orderRepository = db_1.AppDataSource.getRepository(entity_1.Order);
    // const orderItemRepository = AppDataSource.getRepository(OrderItem);
    const productRepository = db_1.AppDataSource.getRepository(entity_1.Product);
    const orderStatusRepository = db_1.AppDataSource.getRepository(entity_1.OrderStatus);
    const couponRepository = db_1.AppDataSource.getRepository(entity_1.Coupon);
    const areaRepository = db_1.AppDataSource.getRepository(entity_1.Area);
    const order = new entity_1.Order();
    let totalAmount = 0;
    let discountAmount = 0;
    let finalAmount = 0;
    let orderItems = [];
    let deliveryFee = 0;
    // let areaName = '';
    // let cityName = '';
    // let Province = '';
    for (const item of orderBody.orderItems || []) {
        const product = await productRepository.findOne({ where: { id: item.product } });
        if (product) {
            const productTotal = product.salePrice * (item.quantity || 1);
            totalAmount += productTotal;
            const orderItem = new entity_1.OrderItem();
            orderItem.order = order.id;
            orderItem.variation = item.variation;
            orderItem.product = product;
            orderItem.quantity = item.quantity || 1;
            orderItem.unitPrice = product.salePrice || 0;
            orderItem.total = productTotal;
            orderItems.push(orderItem);
        }
    }
    orderBody.orderItems = orderItems;
    // await Promise.all(orderItems);
    // orderBody.orderItems = orderItems;
    if (orderBody.area) {
        const area = await areaRepository.findOne({
            where: { id: orderBody.area },
            relations: ['city'], // If you need city information
        });
        if (area) {
            deliveryFee = +area.deliveryFee || 0;
            // areaName = area.name || '';
            // cityName = area.city.name || '';
            // Province = area.city.province || '';
        }
        orderBody.area = { id: orderBody.area };
        orderBody.city = { id: orderBody.city };
    }
    // Apply coupon discount if provided
    if (orderBody.coupon) {
        const now = new Date();
        const coupon = await couponRepository.findOne({ where: { id: orderBody.coupon } });
        if (coupon) {
            const activeFrom = coupon.activeFrom ? new Date(coupon.activeFrom) : undefined;
            const expiresAt = coupon.expiresAt ? new Date(coupon.expiresAt) : undefined;
            if (activeFrom && now < activeFrom)
                throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon not active yet');
            if (expiresAt && now > expiresAt)
                throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon has already expired');
            // 2) Numeric fields (your schema stores DECIMAL as strings like "5.00")
            const minPurchaseAmount = (0, methods_1.toNum)(coupon.minPurchaseAmount); // "5.00" -> 5
            const maxPurchaseAmount = (0, methods_1.toNum)(coupon.maxPurchaseAmount); // "0.00" -> 0 (no cap)
            const fixedAmount = (0, methods_1.toNum)(coupon.discountAmount); // "5.00"
            const percent = (0, methods_1.toNum)(coupon.discountPercentage); // "0.00"
            const maxUsage = (0, methods_1.toNum)(coupon.maxUsage) || null;
            const maxUsagePerUser = (0, methods_1.toNum)(coupon.maxUsagePerUser) || null;
            // 3) Purchase amount constraints
            if (minPurchaseAmount > 0 && totalAmount < minPurchaseAmount) {
                throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon minimum purchase amount not met');
            }
            else if (maxPurchaseAmount > 0 && totalAmount > maxPurchaseAmount) {
                throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon maximum purchase amount exceeded');
            }
            else {
                const totalUsed = await orderRepository.count({
                    where: {
                        coupon: coupon.id,
                    },
                });
                if (maxUsage && totalUsed >= maxUsage)
                    throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon use limit exceeded');
                if (orderBody.customer && maxUsagePerUser) {
                    const userUsed = await orderRepository.count({
                        where: {
                            coupon: coupon.id,
                            customer: { id: orderBody.customer },
                        },
                    });
                    if (maxUsagePerUser && userUsed >= maxUsagePerUser) {
                        throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon user limit exceeded');
                    }
                }
                // 5) Calculate discount
                // Priority: fixed amount if > 0, else percentage if > 0
                if (fixedAmount > 0) {
                    discountAmount = fixedAmount;
                }
                else if (percent > 0) {
                    discountAmount = (totalAmount * percent) / 100;
                }
                // Clamp to not exceed total and truncate to 2 decimals (no rounding)
                discountAmount = Math.min(discountAmount, totalAmount);
                discountAmount = (0, methods_1.trunc2)(discountAmount);
            }
        }
    }
    // Final amount calculation
    finalAmount = totalAmount - discountAmount + (deliveryFee || 0);
    order.amount = finalAmount;
    order.paidTotal = 0;
    order.discount = discountAmount;
    order.deliveryFee = deliveryFee || 0;
    delete orderBody.amount;
    delete orderBody.discount;
    delete orderBody.deliveryFee;
    if (orderBody.orderStatus) {
        const orderStatus = new entity_1.OrderStatus();
        orderStatus.name = orderBody.orderStatus;
        orderStatus.order = order.id;
        await orderStatusRepository.save(orderStatus);
        order.orderStatus = [orderStatus];
        delete orderBody.orderStatus;
    }
    else {
        delete orderBody.orderStatus;
    }
    Object.assign(order, orderBody);
    const savedOrder = await orderRepository.save(order);
    const orderWithCustomer = await orderRepository.findOne({
        where: { id: savedOrder.id },
        relations: ['customer', 'orderItems.product', 'orderStatus', 'city', 'area'], // <- populate
    });
    return orderWithCustomer;
};
/**
 * Get Order by id
 * @param {ObjectId} id
 * @returns {Promise<Order>}
 */
const getOrderById = async (id, customerId) => {
    const orderRepository = db_1.AppDataSource.getRepository(entity_1.Order);
    const filter = { id };
    if (customerId)
        filter.customer = customerId;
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
const updateOrderById = async (orderId, updateBody, customerId) => {
    const orderRepository = db_1.AppDataSource.getRepository(entity_1.Order);
    const orderStatusRepository = db_1.AppDataSource.getRepository(entity_1.OrderStatus);
    const productRepository = db_1.AppDataSource.getRepository(entity_1.Product);
    const filter = { id: orderId };
    if (customerId)
        filter.customer = customerId;
    const order = await orderRepository.findOne({
        where: filter,
        relations: ['orderStatus', 'orderItems.product', 'customer'],
    });
    if (!order) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Order not found!');
    }
    // Check if status is changing to COMPLETED
    const isChangingToCompleted = updateBody.orderStatus === interfaces_1.OrderStatusType.COMPLETED;
    const wasPreviouslyCompleted = order.orderStatus?.some((status) => status.name === interfaces_1.OrderStatusType.COMPLETED);
    if (updateBody.orderStatus) {
        const orderStatus = new entity_1.OrderStatus();
        orderStatus.name = updateBody.orderStatus;
        orderStatus.order = order.id;
        await orderStatusRepository.save(orderStatus);
        if (!order.orderStatus)
            order.orderStatus = [];
        order.orderStatus.push(orderStatus);
        // Decrease product quantities when status changes to COMPLETED
        if (isChangingToCompleted && !wasPreviouslyCompleted && order.orderItems) {
            for (const orderProduct of order.orderItems) {
                const product = await productRepository.findOne({
                    where: { id: orderProduct.product.id },
                });
                if (product) {
                    if (product.quantity < orderProduct.quantity) {
                        throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, `Insufficient stock for product: ${product.name}. Available: ${product.quantity}, Requested: ${orderProduct.quantity}`);
                    }
                    product.quantity -= orderProduct.quantity;
                    await productRepository.save(product);
                }
            }
        }
        delete updateBody.orderStatus;
    }
    else {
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
const deleteOrderById = async (orderId, customerId) => {
    const orderRepository = db_1.AppDataSource.getRepository(entity_1.Order);
    const filter = { id: orderId };
    if (customerId)
        filter.customer = customerId;
    const order = await orderRepository.findOne({
        where: filter,
    });
    if (!order) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Order not found');
    }
    await orderRepository.remove(order);
    return order;
};
exports.default = {
    getOrders,
    createOrder,
    getOrderById,
    updateOrderById,
    deleteOrderById,
};
//# sourceMappingURL=order.service.js.map