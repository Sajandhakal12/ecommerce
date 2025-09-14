"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const wishList_service_1 = __importDefault(require("../services/wishList.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getWishLists = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name', 'user', 'product']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    if (filter.user) {
        filter.user = { id: filter.user };
    }
    if (filter.product) {
        filter.product = { id: filter.product };
    }
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'wishList_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'wishList lists', cache: true });
        return;
    }
    else {
        const result = await wishList_service_1.default.getWishLists(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'wishList lists' });
    }
});
const createWishList = (0, catchAsync_1.default)(async (req, res) => {
    const wishList = await wishList_service_1.default.createWishList({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('wishList_*');
    res.status(http_status_1.status.CREATED).send({ data: wishList, message: 'wishList created' });
});
const getWishList = (0, catchAsync_1.default)(async (req, res) => {
    const wishList = await wishList_service_1.default.getWishListById(parseInt(req.params.id));
    if (!wishList) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'wishList not found!');
    }
    res.send({ data: wishList, message: 'wishList detail' });
});
const updateWishList = (0, catchAsync_1.default)(async (req, res) => {
    const wishList = await wishList_service_1.default.updateWishListById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('wishList_*');
    res.send({ data: wishList, message: 'wishList updated' });
});
const deleteWishList = (0, catchAsync_1.default)(async (req, res) => {
    await wishList_service_1.default.deleteWishListById(parseInt(req.params.id), req.query.user);
    // invalidate cache
    await (0, invalidateCache_1.default)('wishList_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getWishLists,
    createWishList,
    getWishList,
    updateWishList,
    deleteWishList,
};
//# sourceMappingURL=wishList.controller.js.map