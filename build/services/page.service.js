"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const db_1 = require("../db");
/**
 * Query for page
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getPages = async (filter, options) => {
    const pageRepository = db_1.AppDataSource.getRepository(entity_1.Page);
    const [pages, total] = await pageRepository.findAndCount({
        where: filter,
        order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: pages,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Page
 * @param {Object} pageBody
 * @returns {Promise<Page>}
 */
const createPage = async (pageBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Page);
    const page = new entity_1.Page();
    Object.assign(page, pageBody);
    await userRepository.save(page);
    return page;
};
/**
 * Get Page by id
 * @param {ObjectId} id
 * @returns {Promise<Page>}
 */
const getPageById = async (id) => {
    const pageRepository = db_1.AppDataSource.getRepository(entity_1.Page);
    const page = await pageRepository.findOne({
        where: { id },
    });
    return page;
};
/**
 * Update Page by id
 * @param {ObjectId} PageId
 * @param {Object} updateBody
 * @returns {Promise<Page>}
 */
const updatePageById = async (pageId, updateBody) => {
    const pageRepository = db_1.AppDataSource.getRepository(entity_1.Page);
    const page = await pageRepository.findOne({
        where: { id: pageId },
    });
    if (!page) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Page not found!');
    }
    Object.assign(page, updateBody);
    const savedpage = await pageRepository.save(page);
    return savedpage;
};
/**
 * Delete page by id
 * @param {ObjectId} pageId
 * @returns {Promise<ANM>}
 */
const deletePageById = async (pageId) => {
    const pageRepository = db_1.AppDataSource.getRepository(entity_1.Page);
    const page = await pageRepository.findOne({
        where: { id: pageId },
    });
    if (!page) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Page not found');
    }
    await pageRepository.remove(page);
    return page;
};
const getPageBySlug = async (slug) => {
    const pageRepository = db_1.AppDataSource.getRepository(entity_1.Page);
    const page = await pageRepository.findOne({
        where: { slug },
    });
    return page;
};
exports.default = {
    getPages,
    createPage,
    getPageById,
    updatePageById,
    deletePageById,
    getPageBySlug,
};
//# sourceMappingURL=page.service.js.map