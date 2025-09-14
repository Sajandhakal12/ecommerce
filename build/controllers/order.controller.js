"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const config_1 = __importDefault(require("../config/config"));
const config_service_1 = __importDefault(require("../services/config.service"));
const email_service_1 = __importDefault(require("../services/email.service"));
const order_service_1 = __importDefault(require("../services/order.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const pick_1 = __importDefault(require("../utils/pick"));
const redis_client_1 = __importDefault(require("../redis-client"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const getOrders = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name', 'customer']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    if (filter.customer) {
        filter.customer = { id: filter.customer };
    }
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'order_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'order lists', cache: true });
        return;
    }
    else {
        const result = await order_service_1.default.getOrders(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'order lists' });
    }
});
const createOrder = (0, catchAsync_1.default)(async (req, res) => {
    const body = {
        ...req.body,
    };
    const order = await order_service_1.default.createOrder({
        ...body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('order_*');
    const configData = await config_service_1.default.getConfig();
    await new email_service_1.default(configData.salesEmail).prepareSend('order-sales', 'Order Created', {
        appName: config_1.default.appName,
        order,
    });
    await new email_service_1.default(req.user.email).prepareSend('order-purchase', 'Order Created', {
        appName: config_1.default.appName,
        order,
    });
    res.status(http_status_1.status.CREATED).send({ data: order, message: 'order created' });
});
const getOrder = (0, catchAsync_1.default)(async (req, res) => {
    const order = await order_service_1.default.getOrderById(parseInt(req.params.id), req.query.customer);
    if (!order) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'order not found!');
    }
    res.send({ data: order, message: 'order detail' });
});
const updateOrder = (0, catchAsync_1.default)(async (req, res) => {
    const order = await order_service_1.default.updateOrderById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    }, req.query.customer);
    const configData = await config_service_1.default.getConfig();
    await new email_service_1.default(configData.salesEmail).prepareSend('order-sales', 'Order Update', {
        appName: config_1.default.appName,
        order,
    });
    await new email_service_1.default(req.user.email).prepareSend('order-purchase', 'Order Update', {
        appName: config_1.default.appName,
        order,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('order_*');
    res.send({ data: order, message: 'order updated' });
});
const deleteOrder = (0, catchAsync_1.default)(async (req, res) => {
    await order_service_1.default.deleteOrderById(parseInt(req.params.id), req.query.customer);
    // invalidate cache
    await (0, invalidateCache_1.default)('order_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getOrders,
    createOrder,
    getOrder,
    updateOrder,
    deleteOrder,
};
//# sourceMappingURL=order.controller.js.map