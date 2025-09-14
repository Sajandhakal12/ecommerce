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
 * Query for question
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getQuestions = async (filter, options) => {
    const questionRepository = db_1.AppDataSource.getRepository(entity_1.Question);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [questions, total] = await questionRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
        relations: ['product', 'customer'],
    });
    return {
        results: questions,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Question
 * @param {Object} questionBody
 * @returns {Promise<Question>}
 */
const createQuestion = async (questionBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Question);
    const question = new entity_1.Question();
    Object.assign(question, questionBody);
    await userRepository.save(question);
    return question;
};
/**
 * Get Question by id
 * @param {ObjectId} id
 * @returns {Promise<Question>}
 */
const getQuestionById = async (id, customerId) => {
    const questionRepository = db_1.AppDataSource.getRepository(entity_1.Question);
    const filter = { id };
    if (customerId)
        filter.customer = customerId;
    const question = await questionRepository.findOne({
        where: filter,
        relations: ['product', 'customer'],
    });
    return question;
};
/**
 * Update Question by id
 * @param {ObjectId} QuestionId
 * @param {Object} updateBody
 * @returns {Promise<Question>}
 */
const updateQuestionById = async (questionId, updateBody, customerId) => {
    const questionRepository = db_1.AppDataSource.getRepository(entity_1.Question);
    const filter = { id: questionId };
    if (customerId)
        filter.customer = customerId;
    const question = await questionRepository.findOne({
        where: filter,
    });
    if (!question) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Question not found!');
    }
    Object.assign(question, updateBody);
    const savedquestion = await questionRepository.save(question);
    return savedquestion;
};
/**
 * Delete question by id
 * @param {ObjectId} questionId
 * @returns {Promise<ANM>}
 */
const deleteQuestionById = async (questionId, customerId) => {
    const questionRepository = db_1.AppDataSource.getRepository(entity_1.Question);
    const filter = { id: questionId };
    if (customerId)
        filter.customer = customerId;
    const question = await questionRepository.findOne({
        where: filter,
    });
    if (!question) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Question not found');
    }
    await questionRepository.remove(question);
    return question;
};
exports.default = {
    getQuestions,
    createQuestion,
    getQuestionById,
    updateQuestionById,
    deleteQuestionById,
};
//# sourceMappingURL=question.service.js.map