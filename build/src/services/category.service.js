"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const db_1 = require("../db");
/**
 * Query for category
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCategorys = (filter, options) => __awaiter(void 0, void 0, void 0, function* () {
    const categoryRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    const [categorys, total] = yield categoryRepository.findAndCount({
        where: filter,
        order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: categorys,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
});
/**
 * Create a Category
 * @param {Object} categoryBody
 * @returns {Promise<Category>}
 */
const createCategory = (categoryBody) => __awaiter(void 0, void 0, void 0, function* () {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    const category = new entity_1.Category();
    Object.assign(category, categoryBody);
    yield userRepository.save(category);
    return category;
});
/**
 * Get Category by id
 * @param {ObjectId} id
 * @returns {Promise<Category>}
 */
const getCategoryById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const categoryRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    const category = yield categoryRepository.findOne({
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
});
/**
 * Update Category by id
 * @param {ObjectId} CategoryId
 * @param {Object} updateBody
 * @returns {Promise<Category>}
 */
const updateCategoryById = (categoryId, updateBody) => __awaiter(void 0, void 0, void 0, function* () {
    const categoryRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    const category = yield categoryRepository.findOne({
        where: { id: categoryId },
    });
    if (!category) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Category not found!');
    }
    Object.assign(category, updateBody);
    const savedcategory = yield categoryRepository.save(category);
    return savedcategory;
});
/**
 * Delete category by id
 * @param {ObjectId} categoryId
 * @returns {Promise<ANM>}
 */
const deleteCategoryById = (categoryId) => __awaiter(void 0, void 0, void 0, function* () {
    const categoryRepository = db_1.AppDataSource.getRepository(entity_1.Category);
    const category = yield categoryRepository.findOne({
        where: { id: categoryId },
    });
    if (!category) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Category not found');
    }
    yield categoryRepository.remove(category);
    return category;
});
exports.default = {
    getCategorys,
    createCategory,
    getCategoryById,
    updateCategoryById,
    deleteCategoryById,
};
//# sourceMappingURL=category.service.js.map