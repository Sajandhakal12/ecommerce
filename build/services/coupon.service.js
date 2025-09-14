"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const db_1 = require("../db");
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const methods_1 = require("../utils/methods");
/**
 * Query for coupon
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCoupons = async (filter, options) => {
    const couponRepository = db_1.AppDataSource.getRepository(entity_1.Coupon);
    const [coupons, total] = await couponRepository.findAndCount({
        where: filter,
        order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: coupons,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Coupon
 * @param {Object} couponBody
 * @returns {Promise<Coupon>}
 */
const createCoupon = async (couponBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Coupon);
    const coupon = new entity_1.Coupon();
    Object.assign(coupon, couponBody);
    await userRepository.save(coupon);
    return coupon;
};
/**
 * Get Coupon by id
 * @param {ObjectId} id
 * @returns {Promise<Coupon>}
 */
const getCouponById = async (id) => {
    const couponRepository = db_1.AppDataSource.getRepository(entity_1.Coupon);
    const coupon = await couponRepository.findOne({
        where: { id },
    });
    return coupon;
};
const getCouponByCode = async (code, customer) => {
    const couponRepository = db_1.AppDataSource.getRepository(entity_1.Coupon);
    const orderRepository = db_1.AppDataSource.getRepository(entity_1.Order);
    const coupon = await couponRepository.findOne({
        where: { code },
    });
    const now = new Date();
    if (coupon) {
        const activeFrom = coupon.activeFrom ? new Date(coupon.activeFrom) : undefined;
        const expiresAt = coupon.expiresAt ? new Date(coupon.expiresAt) : undefined;
        if (activeFrom && now < activeFrom)
            throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon not active yet');
        if (expiresAt && now > expiresAt)
            throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon has already expired');
        const maxUsage = (0, methods_1.toNum)(coupon.maxUsage) || null;
        const maxUsagePerUser = (0, methods_1.toNum)(coupon.maxUsagePerUser) || null;
        const totalUsed = await orderRepository.count({
            where: {
                coupon: coupon.id,
            },
        });
        if (maxUsage && totalUsed >= maxUsage)
            throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon use limit exceeded');
        if (customer && maxUsagePerUser) {
            const userUsed = await orderRepository.count({
                where: {
                    coupon: coupon.id,
                    customer: { id: customer },
                },
            });
            if (maxUsagePerUser && userUsed >= maxUsagePerUser) {
                throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Coupon user limit exceeded');
            }
        }
    }
    return coupon;
};
const updateCouponById = async (couponId, updateBody) => {
    const couponRepository = db_1.AppDataSource.getRepository(entity_1.Coupon);
    const coupon = await couponRepository.findOne({
        where: { id: couponId },
    });
    if (!coupon) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Coupon not found!');
    }
    Object.assign(coupon, updateBody);
    const savedcoupon = await couponRepository.save(coupon);
    return savedcoupon;
};
/**
 * Delete coupon by id
 * @param {ObjectId} couponId
 * @returns {Promise<ANM>}
 */
const deleteCouponById = async (couponId) => {
    const couponRepository = db_1.AppDataSource.getRepository(entity_1.Coupon);
    const coupon = await couponRepository.findOne({
        where: { id: couponId },
    });
    if (!coupon) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Coupon not found');
    }
    await couponRepository.remove(coupon);
    return coupon;
};
exports.default = {
    getCoupons,
    createCoupon,
    getCouponById,
    updateCouponById,
    deleteCouponById,
    getCouponByCode,
};
//# sourceMappingURL=coupon.service.js.map