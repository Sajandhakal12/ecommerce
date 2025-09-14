"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const blog_service_1 = __importDefault(require("../services/blog.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getBlogs = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['title', 'type']);
    if (filter.title) {
        filter.title = (0, typeorm_1.ILike)(`%${filter.title}%`);
    }
    else
        delete filter.title;
    if (filter.type === 'published') {
        filter.isPublished = true;
    }
    else if (filter.type === 'unpublished') {
        filter.isPublished = false;
    }
    delete filter.type;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'blog_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'blog lists', cache: true });
        return;
    }
    else {
        const result = await blog_service_1.default.getBlogs(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'blog lists' });
    }
});
const createBlog = (0, catchAsync_1.default)(async (req, res) => {
    const blog = await blog_service_1.default.createBlog({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('blog_*');
    res.status(http_status_1.status.CREATED).send({ data: blog, message: 'blog created' });
});
const getBlog = (0, catchAsync_1.default)(async (req, res) => {
    const blog = await blog_service_1.default.getBlogById(parseInt(req.params.id));
    if (!blog) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'blog not found!');
    }
    res.send({ data: blog, message: 'blog detail' });
});
const updateBlog = (0, catchAsync_1.default)(async (req, res) => {
    const blog = await blog_service_1.default.updateBlogById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('blog_*');
    res.send({ data: blog, message: 'blog updated' });
});
const deleteBlog = (0, catchAsync_1.default)(async (req, res) => {
    await blog_service_1.default.deleteBlogById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('blog_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getBlogs,
    createBlog,
    getBlog,
    updateBlog,
    deleteBlog,
};
//# sourceMappingURL=blog.controller.js.map