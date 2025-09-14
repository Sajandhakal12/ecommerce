"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const cart_service_1 = __importDefault(require("../services/cart.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getCarts = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name', 'user']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'cart_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'cart lists', cache: true });
        return;
    }
    else {
        const result = await cart_service_1.default.getCarts(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'cart lists' });
    }
});
const createCart = (0, catchAsync_1.default)(async (req, res) => {
    const cart = await cart_service_1.default.createCart({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('cart_*');
    res.status(http_status_1.status.CREATED).send({ data: cart, message: 'cart created' });
});
const getCart = (0, catchAsync_1.default)(async (req, res) => {
    const cart = await cart_service_1.default.getCartById(parseInt(req.params.id));
    if (!cart) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'cart not found!');
    }
    res.send({ data: cart, message: 'cart detail' });
});
const deleteCart = (0, catchAsync_1.default)(async (req, res) => {
    await cart_service_1.default.deleteCartById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('cart_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getCarts,
    createCart,
    getCart,
    deleteCart,
};
//# sourceMappingURL=cart.controller.js.map