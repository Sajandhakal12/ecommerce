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
 * Query for faq
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getFaqs = async (filter, options) => {
    const faqRepository = db_1.AppDataSource.getRepository(entity_1.Faq);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [faqs, total] = await faqRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: faqs,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Faq
 * @param {Object} faqBody
 * @returns {Promise<Faq>}
 */
const createFaq = async (faqBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Faq);
    const faq = new entity_1.Faq();
    Object.assign(faq, faqBody);
    await userRepository.save(faq);
    return faq;
};
/**
 * Get Faq by id
 * @param {ObjectId} id
 * @returns {Promise<Faq>}
 */
const getFaqById = async (id) => {
    const faqRepository = db_1.AppDataSource.getRepository(entity_1.Faq);
    const faq = await faqRepository.findOne({
        where: { id },
    });
    return faq;
};
/**
 * Update Faq by id
 * @param {ObjectId} FaqId
 * @param {Object} updateBody
 * @returns {Promise<Faq>}
 */
const updateFaqById = async (faqId, updateBody) => {
    const faqRepository = db_1.AppDataSource.getRepository(entity_1.Faq);
    const faq = await faqRepository.findOne({
        where: { id: faqId },
    });
    if (!faq) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Faq not found!');
    }
    Object.assign(faq, updateBody);
    const savedfaq = await faqRepository.save(faq);
    return savedfaq;
};
/**
 * Delete faq by id
 * @param {ObjectId} faqId
 * @returns {Promise<ANM>}
 */
const deleteFaqById = async (faqId) => {
    const faqRepository = db_1.AppDataSource.getRepository(entity_1.Faq);
    const faq = await faqRepository.findOne({
        where: { id: faqId },
    });
    if (!faq) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Faq not found');
    }
    await faqRepository.remove(faq);
    return faq;
};
exports.default = {
    getFaqs,
    createFaq,
    getFaqById,
    updateFaqById,
    deleteFaqById,
};
//# sourceMappingURL=faq.service.js.map