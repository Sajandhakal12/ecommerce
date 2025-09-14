"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const testimonial_service_1 = __importDefault(require("../services/testimonial.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getTestimonials = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['author', 'type']);
    if (filter.author) {
        filter.author = (0, typeorm_1.ILike)(`%${filter.author}%`);
    }
    else
        delete filter.author;
    if (filter.type === 'published') {
        filter.isPublished = true;
    }
    else if (filter.type === 'unpublished') {
        filter.isPublished = false;
    }
    delete filter.type;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'testimonial_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'testimonial lists', cache: true });
        return;
    }
    else {
        const result = await testimonial_service_1.default.getTestimonials(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'testimonial lists' });
    }
});
const createTestimonial = (0, catchAsync_1.default)(async (req, res) => {
    const testimonial = await testimonial_service_1.default.createTestimonial({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('testimonial_*');
    res.status(http_status_1.status.CREATED).send({ data: testimonial, message: 'testimonial created' });
});
const getTestimonial = (0, catchAsync_1.default)(async (req, res) => {
    const testimonial = await testimonial_service_1.default.getTestimonialById(parseInt(req.params.id));
    if (!testimonial) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'testimonial not found!');
    }
    res.send({ data: testimonial, message: 'testimonial detail' });
});
const updateTestimonial = (0, catchAsync_1.default)(async (req, res) => {
    const testimonial = await testimonial_service_1.default.updateTestimonialById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('testimonial_*');
    res.send({ data: testimonial, message: 'testimonial updated' });
});
const deleteTestimonial = (0, catchAsync_1.default)(async (req, res) => {
    await testimonial_service_1.default.deleteTestimonialById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('testimonial_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getTestimonials,
    createTestimonial,
    getTestimonial,
    updateTestimonial,
    deleteTestimonial,
};
//# sourceMappingURL=testimonial.controller.js.map