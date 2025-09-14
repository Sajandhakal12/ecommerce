"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getCoupons = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer(),
        page: joi_1.default.number().integer(),
        name: joi_1.default.string().allow(''),
    }),
};
const createCoupon = {
    body: joi_1.default.object().keys({
        code: joi_1.default.string().required(),
        discountAmount: joi_1.default.number(),
        discountPercentage: joi_1.default.number(),
        minPurchaseAmount: joi_1.default.number(),
        maxPurchaseAmount: joi_1.default.number(),
        maxUsage: joi_1.default.number(),
        maxUsagePerUser: joi_1.default.number(),
        activeFrom: joi_1.default.string(),
        expiresAt: joi_1.default.string(),
    }),
};
const getCoupon = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateCoupon = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        code: joi_1.default.string(),
        discountAmount: joi_1.default.number(),
        discountPercentage: joi_1.default.number(),
        minPurchaseAmount: joi_1.default.number(),
        maxPurchaseAmount: joi_1.default.number(),
        maxUsage: joi_1.default.number(),
        maxUsagePerUser: joi_1.default.number(),
        activeFrom: joi_1.default.string(),
        expiresAt: joi_1.default.string(),
    })
        .min(1),
};
const deleteCoupon = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const statusCheck = {
    query: joi_1.default.object().keys({
        code: joi_1.default.string().required(),
    }),
};
exports.default = {
    getCoupons,
    createCoupon,
    getCoupon,
    updateCoupon,
    deleteCoupon,
    statusCheck,
};
//# sourceMappingURL=coupon.validation.js.map