"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const coupon_service_1 = __importDefault(require("../services/coupon.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const pick_1 = __importDefault(require("../utils/pick"));
const redis_client_1 = __importDefault(require("../redis-client"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const getCoupons = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    else
        delete filter.name;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'coupon_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'coupon lists', cache: true });
        return;
    }
    else {
        const result = await coupon_service_1.default.getCoupons(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'coupon lists' });
    }
});
const createCoupon = (0, catchAsync_1.default)(async (req, res) => {
    const coupon = await coupon_service_1.default.createCoupon({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('coupon_*');
    res.status(http_status_1.status.CREATED).send({ data: coupon, message: 'coupon created' });
});
const getCoupon = (0, catchAsync_1.default)(async (req, res) => {
    const coupon = await coupon_service_1.default.getCouponById(parseInt(req.params.id));
    if (!coupon) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'coupon not found!');
    }
    res.send({ data: coupon, message: 'coupon detail' });
});
const statusCheck = (0, catchAsync_1.default)(async (req, res) => {
    const coupon = await coupon_service_1.default.getCouponByCode(req.query.code, req.user.id);
    if (!coupon) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'coupon not found!');
    }
    res.send({ data: coupon, message: 'coupon detail' });
});
const updateCoupon = (0, catchAsync_1.default)(async (req, res) => {
    const coupon = await coupon_service_1.default.updateCouponById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('coupon_*');
    res.send({ data: coupon, message: 'coupon updated' });
});
const deleteCoupon = (0, catchAsync_1.default)(async (req, res) => {
    await coupon_service_1.default.deleteCouponById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('coupon_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getCoupons,
    createCoupon,
    getCoupon,
    updateCoupon,
    deleteCoupon,
    statusCheck,
};
//# sourceMappingURL=coupon.controller.js.map