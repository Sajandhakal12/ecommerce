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
 * Query for testimonial
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getTestimonials = async (filter, options) => {
    const testimonialRepository = db_1.AppDataSource.getRepository(entity_1.Testimonial);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [testimonials, total] = await testimonialRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: testimonials,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Testimonial
 * @param {Object} testimonialBody
 * @returns {Promise<Testimonial>}
 */
const createTestimonial = async (testimonialBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Testimonial);
    const testimonial = new entity_1.Testimonial();
    Object.assign(testimonial, testimonialBody);
    await userRepository.save(testimonial);
    return testimonial;
};
/**
 * Get Testimonial by id
 * @param {ObjectId} id
 * @returns {Promise<Testimonial>}
 */
const getTestimonialById = async (id) => {
    const testimonialRepository = db_1.AppDataSource.getRepository(entity_1.Testimonial);
    const testimonial = await testimonialRepository.findOne({
        where: { id },
    });
    return testimonial;
};
/**
 * Update Testimonial by id
 * @param {ObjectId} TestimonialId
 * @param {Object} updateBody
 * @returns {Promise<Testimonial>}
 */
const updateTestimonialById = async (testimonialId, updateBody) => {
    const testimonialRepository = db_1.AppDataSource.getRepository(entity_1.Testimonial);
    const testimonial = await testimonialRepository.findOne({
        where: { id: testimonialId },
    });
    if (!testimonial) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Testimonial not found!');
    }
    Object.assign(testimonial, updateBody);
    const savedtestimonial = await testimonialRepository.save(testimonial);
    return savedtestimonial;
};
/**
 * Delete testimonial by id
 * @param {ObjectId} testimonialId
 * @returns {Promise<ANM>}
 */
const deleteTestimonialById = async (testimonialId) => {
    const testimonialRepository = db_1.AppDataSource.getRepository(entity_1.Testimonial);
    const testimonial = await testimonialRepository.findOne({
        where: { id: testimonialId },
    });
    if (!testimonial) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Testimonial not found');
    }
    await testimonialRepository.remove(testimonial);
    return testimonial;
};
exports.default = {
    getTestimonials,
    createTestimonial,
    getTestimonialById,
    updateTestimonialById,
    deleteTestimonialById,
};
//# sourceMappingURL=testimonial.service.js.map