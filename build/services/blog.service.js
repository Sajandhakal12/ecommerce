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
 * Query for blog
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getBlogs = async (filter, options) => {
    const blogRepository = db_1.AppDataSource.getRepository(entity_1.Blog);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [blogs, total] = await blogRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: blogs,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Blog
 * @param {Object} blogBody
 * @returns {Promise<Blog>}
 */
const createBlog = async (blogBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Blog);
    const blog = new entity_1.Blog();
    Object.assign(blog, blogBody);
    await userRepository.save(blog);
    return blog;
};
/**
 * Get Blog by id
 * @param {ObjectId} id
 * @returns {Promise<Blog>}
 */
const getBlogById = async (id) => {
    const blogRepository = db_1.AppDataSource.getRepository(entity_1.Blog);
    const blog = await blogRepository.findOne({
        where: { id },
    });
    return blog;
};
/**
 * Update Blog by id
 * @param {ObjectId} BlogId
 * @param {Object} updateBody
 * @returns {Promise<Blog>}
 */
const updateBlogById = async (blogId, updateBody) => {
    const blogRepository = db_1.AppDataSource.getRepository(entity_1.Blog);
    const blog = await blogRepository.findOne({
        where: { id: blogId },
    });
    if (!blog) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Blog not found!');
    }
    Object.assign(blog, updateBody);
    const savedblog = await blogRepository.save(blog);
    return savedblog;
};
/**
 * Delete blog by id
 * @param {ObjectId} blogId
 * @returns {Promise<ANM>}
 */
const deleteBlogById = async (blogId) => {
    const blogRepository = db_1.AppDataSource.getRepository(entity_1.Blog);
    const blog = await blogRepository.findOne({
        where: { id: blogId },
    });
    if (!blog) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Blog not found');
    }
    await blogRepository.remove(blog);
    return blog;
};
exports.default = {
    getBlogs,
    createBlog,
    getBlogById,
    updateBlogById,
    deleteBlogById,
};
//# sourceMappingURL=blog.service.js.map