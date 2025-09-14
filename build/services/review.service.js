"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const db_1 = require("../db");
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
/**
 * Query for review
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getReviews = async (filter, options) => {
    const reviewRepository = db_1.AppDataSource.getRepository(entity_1.Review);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [reviews, total] = await reviewRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
        relations: ['user', 'product'],
    });
    return {
        results: reviews,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Review
 * @param {Object} reviewBody
 * @returns {Promise<Review>}
 */
const createReview = async (reviewBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Review);
    const productRepository = db_1.AppDataSource.getRepository(entity_1.Product);
    const review = new entity_1.Review();
    Object.assign(review, reviewBody);
    await userRepository.save(review);
    // Step 2: Calculate the new average rating for the product
    const { avgRating } = await userRepository
        .createQueryBuilder('review')
        .select('COALESCE(AVG(review.rating), 0)', 'avgRating')
        .where('review.product = :product', { product: review.product })
        .getRawOne();
    // Step 3: Update the product with the new average rating
    await productRepository.update(review.product, { averageRating: avgRating });
    return review;
};
/**
 * Get Review by id
 * @param {ObjectId} id
 * @returns {Promise<Review>}
 */
const getReviewById = async (id, user) => {
    const reviewRepository = db_1.AppDataSource.getRepository(entity_1.Review);
    const filter = {
        id,
    };
    if (user) {
        filter.user = { id: user };
    }
    const review = await reviewRepository.findOne({
        where: filter,
        relations: ['user', 'product'],
    });
    return review;
};
/**
 * Update Review by id
 * @param {ObjectId} ReviewId
 * @param {Object} updateBody
 * @returns {Promise<Review>}
 */
const updateReviewById = async (reviewId, updateBody, user) => {
    const reviewRepository = db_1.AppDataSource.getRepository(entity_1.Review);
    const productRepository = db_1.AppDataSource.getRepository(entity_1.Product);
    const filter = {
        id: reviewId,
    };
    if (user) {
        filter.user = { id: user };
    }
    const review = await reviewRepository.findOne({
        where: filter,
        relations: ['product'],
    });
    if (!review) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Review not found!');
    }
    console.log(updateBody, review, 'review');
    Object.assign(review, updateBody);
    const savedreview = await reviewRepository.save(review);
    if (review?.product?.id) {
        // Step 2: Calculate the new average rating for the product
        const { avgRating } = await reviewRepository
            .createQueryBuilder('review')
            .select('COALESCE(AVG(review.rating), 0)', 'avgRating')
            .where('review.product = :product', { product: review.product.id })
            .getRawOne();
        // Step 3: Update the product with the new average rating
        await productRepository.update(review.product.id, { averageRating: avgRating });
    }
    return savedreview;
};
/**
 * Delete review by id
 * @param {ObjectId} reviewId
 * @returns {Promise<ANM>}
 */
const deleteReviewById = async (reviewId, user) => {
    const reviewRepository = db_1.AppDataSource.getRepository(entity_1.Review);
    const productRepository = db_1.AppDataSource.getRepository(entity_1.Product);
    const filter = {
        id: reviewId,
    };
    if (user) {
        filter.user = { id: user };
    }
    const review = await reviewRepository.findOne({
        where: filter,
        relations: ['product'],
    });
    if (!review) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Review not found');
    }
    await reviewRepository.remove(review);
    // Step 2: Calculate the new average rating for the product
    if (review?.product) {
        const { avgRating } = await reviewRepository
            .createQueryBuilder('review')
            .select('COALESCE(AVG(review.rating), 0)', 'avgRating')
            .where('review.product = :product', { product: review.product.id })
            .getRawOne();
        // Step 3: Update the product with the new average rating
        await productRepository.update(review.product.id, { averageRating: avgRating });
    }
    return review;
};
exports.default = {
    getReviews,
    createReview,
    getReviewById,
    updateReviewById,
    deleteReviewById,
};
//# sourceMappingURL=review.service.js.map