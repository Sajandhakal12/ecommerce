"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const interfaces_1 = require("../interfaces");
const joi_1 = __importDefault(require("joi"));
const getOrders = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        customer: joi_1.default.number(),
    }),
};
const createOrder = {
    body: joi_1.default.object().keys({
        customer: joi_1.default.number().required(), // Assuming customer is stored as a user ID
        // amount: Joi.number().positive().required(),
        // paidTotal: Joi.number().positive().required(),
        paymentId: joi_1.default.string().optional().allow(null),
        paymentGateway: joi_1.default.string()
            .valid(...Object.values(interfaces_1.PaymentGatewayType))
            .required(),
        coupon: joi_1.default.number().optional().allow(null),
        shop: joi_1.default.number().optional().allow(null),
        discount: joi_1.default.number().min(0).optional().allow(null),
        deliveryFee: joi_1.default.number().min(0).optional().allow(null),
        orderItems: joi_1.default.array()
            .items(joi_1.default.object({
            product: joi_1.default.number().required(),
            quantity: joi_1.default.number().min(1).required(),
            variation: joi_1.default.object().optional(), // If product variations exist
        }))
            .min(1)
            .required(),
        billingAddress: joi_1.default.string().optional().allow(null),
        orderStatus: joi_1.default.string().valid(...Object.values(interfaces_1.OrderStatusType)),
        fullName: joi_1.default.string().allow(''),
        region: joi_1.default.string().allow(''),
        phone: joi_1.default.string().allow(''),
        city: joi_1.default.string().allow(''),
        buildingNo: joi_1.default.string().allow(''),
        area: joi_1.default.string().allow(''),
        colony: joi_1.default.string().allow(''),
        email: joi_1.default.string().allow(''),
    }),
};
const getOrder = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateOrder = {
    query: joi_1.default.object().keys({
        customer: joi_1.default.number().required(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        customer: joi_1.default.number().required(),
        amount: joi_1.default.number().positive().required(),
        paidTotal: joi_1.default.number().required(),
        paymentId: joi_1.default.string().optional().allow(null),
        paymentGateway: joi_1.default.string().valid('CASH_ON_DELIVERY', 'CREDIT_CARD', 'PAYPAL').required(),
        coupon: joi_1.default.number().optional().allow(null),
        shop: joi_1.default.number().optional().allow(null),
        discount: joi_1.default.number().min(0).optional().allow(null),
        deliveryFee: joi_1.default.number().min(0).optional().allow(null),
        products: joi_1.default.array()
            .items(joi_1.default.object({
            product: joi_1.default.number().required(),
            quantity: joi_1.default.number().min(1).required(),
            variation: joi_1.default.object().optional(),
        }))
            .min(1)
            .required(),
        billingAddress: joi_1.default.string().optional().allow(null),
        orderStatus: joi_1.default.string().required(),
        fullName: joi_1.default.string().allow(''),
        region: joi_1.default.string().allow(''),
        phone: joi_1.default.string().allow(''),
        city: joi_1.default.string().allow(''),
        buildingNo: joi_1.default.string().allow(''),
        area: joi_1.default.string().allow(''),
        colony: joi_1.default.string().allow(''),
        email: joi_1.default.string().allow(''),
    })
        .min(1),
};
const changeStatus = {
    query: joi_1.default.object().keys({
        customer: joi_1.default.number().required(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        orderStatus: joi_1.default.string().required(),
        paidTotal: joi_1.default.number().allow(null),
        remark: joi_1.default.string().allow(''),
        vendor: joi_1.default.number().allow(null),
        deliveryName: joi_1.default.string().allow(''),
        deliveryManPhone: joi_1.default.string().allow(''),
    })
        .min(1),
};
const deleteOrder = {
    query: joi_1.default.object().keys({
        customer: joi_1.default.number().required(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getOrders,
    createOrder,
    getOrder,
    updateOrder,
    deleteOrder,
    changeStatus,
};
//# sourceMappingURL=order.validation.js.map