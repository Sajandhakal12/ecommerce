"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const brand_service_1 = __importDefault(require("../services/brand.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getBrands = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name', 'type']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    else
        delete filter.name;
    if (filter.type === 'published') {
        filter.isPublished = true;
    }
    else if (filter.type === 'unpublished') {
        filter.isPublished = false;
    }
    delete filter.type;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'brand_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'brand lists', cache: true });
        return;
    }
    else {
        const result = await brand_service_1.default.getBrands(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'brand lists' });
    }
});
const createBrand = (0, catchAsync_1.default)(async (req, res) => {
    const brand = await brand_service_1.default.createBrand({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('brand_*');
    res.status(http_status_1.status.CREATED).send({ data: brand, message: 'brand created' });
});
const getBrand = (0, catchAsync_1.default)(async (req, res) => {
    const brand = await brand_service_1.default.getBrandById(parseInt(req.params.id));
    if (!brand) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'brand not found!');
    }
    res.send({ data: brand, message: 'brand detail' });
});
const updateBrand = (0, catchAsync_1.default)(async (req, res) => {
    const brand = await brand_service_1.default.updateBrandById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('brand_*');
    res.send({ data: brand, message: 'brand updated' });
});
const deleteBrand = (0, catchAsync_1.default)(async (req, res) => {
    await brand_service_1.default.deleteBrandById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('brand_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getBrands,
    createBrand,
    getBrand,
    updateBrand,
    deleteBrand,
};
//# sourceMappingURL=brand.controller.js.map