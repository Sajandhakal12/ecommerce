"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const page_service_1 = __importDefault(require("../services/page.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const pick_1 = __importDefault(require("../utils/pick"));
const redis_client_1 = __importDefault(require("../redis-client"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const getPages = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    else
        delete filter.name;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'page_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'page lists', cache: true });
        return;
    }
    else {
        const result = await page_service_1.default.getPages(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'page lists' });
    }
});
const createPage = (0, catchAsync_1.default)(async (req, res) => {
    const page = await page_service_1.default.createPage({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('page_*');
    res.status(http_status_1.status.CREATED).send({ data: page, message: 'page created' });
});
const getPage = (0, catchAsync_1.default)(async (req, res) => {
    const page = await page_service_1.default.getPageById(parseInt(req.params.id));
    if (!page) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'page not found!');
    }
    res.send({ data: page, message: 'page detail' });
});
const getPageBySlug = (0, catchAsync_1.default)(async (req, res) => {
    const page = await page_service_1.default.getPageBySlug(req.params.slug);
    if (!page) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'page not found!');
    }
    res.send({ data: page, message: 'page detail' });
});
const updatePage = (0, catchAsync_1.default)(async (req, res) => {
    const page = await page_service_1.default.updatePageById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('page_*');
    res.send({ data: page, message: 'page updated' });
});
const deletePage = (0, catchAsync_1.default)(async (req, res) => {
    await page_service_1.default.deletePageById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('page_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getPages,
    createPage,
    getPage,
    updatePage,
    deletePage,
    getPageBySlug,
};
//# sourceMappingURL=page.controller.js.map