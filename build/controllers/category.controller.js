"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const category_service_1 = __importDefault(require("../services/category.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getCategorys = (0, catchAsync_1.default)(async (req, res) => {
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
    const cacheKey = 'category_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'category lists', cache: true });
        return;
    }
    else {
        const result = await category_service_1.default.getCategorys(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'category lists' });
    }
});
const createCategory = (0, catchAsync_1.default)(async (req, res) => {
    const category = await category_service_1.default.createCategory({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('category_*');
    res.status(http_status_1.status.CREATED).send({ data: category, message: 'category created' });
});
const getCategory = (0, catchAsync_1.default)(async (req, res) => {
    const category = await category_service_1.default.getCategoryById(parseInt(req.params.id));
    if (!category) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'category not found!');
    }
    res.send({ data: category, message: 'category detail' });
});
const updateCategory = (0, catchAsync_1.default)(async (req, res) => {
    const category = await category_service_1.default.updateCategoryById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('category_*');
    res.send({ data: category, message: 'category updated' });
});
const deleteCategory = (0, catchAsync_1.default)(async (req, res) => {
    await category_service_1.default.deleteCategoryById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('category_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getCategorys,
    createCategory,
    getCategory,
    updateCategory,
    deleteCategory,
};
//# sourceMappingURL=category.controller.js.map