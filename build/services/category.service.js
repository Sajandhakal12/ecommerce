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
 * Query for category
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCategorys = async (filter, options) => {
    const categoryRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [categorys, total] = await categoryRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
        relations: ['parentCategory'],
    });
    return {
        results: categorys,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Category
 * @param {Object} categoryBody
 * @returns {Promise<Category>}
 */
const createCategory = async (categoryBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    const category = new entity_1.Category();
    Object.assign(category, categoryBody);
    await userRepository.save(category);
    return category;
};
/**
 * Get Category by id
 * @param {ObjectId} id
 * @returns {Promise<Category>}
 */
const getCategoryById = async (id) => {
    const categoryRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    const category = await categoryRepository.findOne({
        where: { id },
        relations: ['parentCategory'],
        select: {
            parentCategory: {
                id: true,
                name: true,
            },
        },
    });
    return category;
};
/**
 * Update Category by id
 * @param {ObjectId} CategoryId
 * @param {Object} updateBody
 * @returns {Promise<Category>}
 */
const updateCategoryById = async (categoryId, updateBody) => {
    const categoryRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    const category = await categoryRepository.findOne({
        where: { id: categoryId },
    });
    if (!category) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Category not found!');
    }
    Object.assign(category, updateBody);
    const savedcategory = await categoryRepository.save(category);
    return savedcategory;
};
/**
 * Delete category by id
 * @param {ObjectId} categoryId
 * @returns {Promise<ANM>}
 */
const deleteCategoryById = async (categoryId) => {
    const categoryRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    const category = await categoryRepository.findOne({
        where: { id: categoryId },
    });
    if (!category) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Category not found');
    }
    await categoryRepository.remove(category);
    return category;
};
exports.default = {
    getCategorys,
    createCategory,
    getCategoryById,
    updateCategoryById,
    deleteCategoryById,
};
//# sourceMappingURL=category.service.js.map