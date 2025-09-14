"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const menu_service_1 = __importDefault(require("../services/menu.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getMenus = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['title', 'type', 'parent']);
    if (filter.title) {
        filter.title = (0, typeorm_1.ILike)(`%${filter.title}%`);
    }
    else
        delete filter.title;
    if (filter.parent) {
        filter.parent = (0, typeorm_1.IsNull)();
    }
    else
        delete filter.parent;
    if (filter.type === 'published') {
        filter.isPublished = true;
    }
    else if (filter.type === 'unpublished') {
        filter.isPublished = false;
    }
    delete filter.type;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'menu_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'menu lists', cache: true });
        return;
    }
    else {
        const result = await menu_service_1.default.getMenus(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'menu lists' });
    }
});
const createMenu = (0, catchAsync_1.default)(async (req, res) => {
    const body = req.body;
    if (body.products && body.products.length) {
        body.products = body.products.map((id) => ({ id }));
    }
    if (body.categories && body.categories.length) {
        body.categories = body.categories.map((id) => ({ id }));
    }
    if (body.collections && body.collections.length) {
        body.collections = body.collections.map((id) => ({ id }));
    }
    const menu = await menu_service_1.default.createMenu({
        ...body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('menu_*');
    res.status(http_status_1.status.CREATED).send({ data: menu, message: 'menu created' });
});
const getMenu = (0, catchAsync_1.default)(async (req, res) => {
    const menu = await menu_service_1.default.getMenuById(parseInt(req.params.id));
    if (!menu) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'menu not found!');
    }
    res.send({ data: menu, message: 'menu detail' });
});
const updateMenu = (0, catchAsync_1.default)(async (req, res) => {
    const body = req.body;
    if (body.products && body.products.length) {
        body.products = body.products.map((id) => ({ id }));
    }
    if (body.categories && body.categories.length) {
        body.categories = body.categories.map((id) => ({ id }));
    }
    if (body.collections && body.collections.length) {
        body.collections = body.collections.map((id) => ({ id }));
    }
    const menu = await menu_service_1.default.updateMenuById(parseInt(req.params.id), {
        ...body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('menu_*');
    res.send({ data: menu, message: 'menu updated' });
});
const deleteMenu = (0, catchAsync_1.default)(async (req, res) => {
    await menu_service_1.default.deleteMenuById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('menu_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getMenus,
    createMenu,
    getMenu,
    updateMenu,
    deleteMenu,
};
//# sourceMappingURL=menu.controller.js.map