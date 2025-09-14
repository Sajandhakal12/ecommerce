"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const review_service_1 = __importDefault(require("../services/review.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getReviews = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name', 'product']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'review_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'review lists', cache: true });
        return;
    }
    else {
        const result = await review_service_1.default.getReviews(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'review lists' });
    }
});
const createReview = (0, catchAsync_1.default)(async (req, res) => {
    const review = await review_service_1.default.createReview({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('review_*');
    res.status(http_status_1.status.CREATED).send({ data: review, message: 'review created' });
});
const getReview = (0, catchAsync_1.default)(async (req, res) => {
    const review = await review_service_1.default.getReviewById(parseInt(req.params.id), req.query.user);
    if (!review) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'review not found!');
    }
    res.send({ data: review, message: 'review detail' });
});
const updateReview = (0, catchAsync_1.default)(async (req, res) => {
    const review = await review_service_1.default.updateReviewById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    }, req.query.user);
    // invalidate cache
    await (0, invalidateCache_1.default)('review_*');
    res.send({ data: review, message: 'review updated' });
});
const deleteReview = (0, catchAsync_1.default)(async (req, res) => {
    await review_service_1.default.deleteReviewById(parseInt(req.params.id), req.query.user);
    // invalidate cache
    await (0, invalidateCache_1.default)('review_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getReviews,
    createReview,
    getReview,
    updateReview,
    deleteReview,
};
//# sourceMappingURL=review.controller.js.map