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
 * Query for FAQ
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getFAQs = (filter, options) => __awaiter(void 0, void 0, void 0, function* () {
    const FAQRepository = db_1.AppDataSource.getRepository(entity_1.FAQ);
    const [FAQs, total] = yield FAQRepository.findAndCount({
        where: filter,
        order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: FAQs,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
});
/**
 * Create a FAQ
 * @param {Object} FAQBody
 * @returns {Promise<FAQ>}
 */
const createFAQ = (FAQBody) => __awaiter(void 0, void 0, void 0, function* () {
    const userRepository = db_1.AppDataSource.getRepository(FAQ);
    const FAQ = new FAQ();
    Object.assign(FAQ, FAQBody);
    yield userRepository.save(FAQ);
    return FAQ;
});
/**
 * Get FAQ by id
 * @param {ObjectId} id
 * @returns {Promise<FAQ>}
 */
const getFAQById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const FAQRepository = db_1.AppDataSource.getRepository(FAQ);
    const FAQ = yield FAQRepository.findOne({
        where: { id },
    });
    return FAQ;
});
/**
 * Update FAQ by id
 * @param {ObjectId} FAQId
 * @param {Object} updateBody
 * @returns {Promise<FAQ>}
 */
const updateFAQById = (FAQId, updateBody) => __awaiter(void 0, void 0, void 0, function* () {
    const FAQRepository = db_1.AppDataSource.getRepository(FAQ);
    const FAQ = yield FAQRepository.findOne({
        where: { id: FAQId },
    });
    if (!FAQ) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, "FAQ not found!");
    }
    Object.assign(FAQ, updateBody);
    const savedFAQ = yield FAQRepository.save(FAQ);
    return savedFAQ;
});
/**
 * Delete FAQ by id
 * @param {ObjectId} FAQId
 * @returns {Promise<ANM>}
 */
const deleteFAQById = (FAQId) => __awaiter(void 0, void 0, void 0, function* () {
    const FAQRepository = db_1.AppDataSource.getRepository(FAQ);
    const FAQ = yield FAQRepository.findOne({
        where: { id: FAQId },
    });
    if (!FAQ) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'FAQ not found');
    }
    yield FAQRepository.remove(FAQ);
    return FAQ;
});
exports.default = {
    getFAQs,
    createFAQ,
    getFAQById,
    updateFAQById,
    deleteFAQById,
};
//# sourceMappingURL=FAQ.service.js.map