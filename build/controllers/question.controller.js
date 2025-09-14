"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const question_service_1 = __importDefault(require("../services/question.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getQuestions = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'question_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'question lists', cache: true });
        return;
    }
    else {
        const result = await question_service_1.default.getQuestions(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'question lists' });
    }
});
const createQuestion = (0, catchAsync_1.default)(async (req, res) => {
    const question = await question_service_1.default.createQuestion({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('question_*');
    res.status(http_status_1.status.CREATED).send({ data: question, message: 'question created' });
});
const getQuestion = (0, catchAsync_1.default)(async (req, res) => {
    const question = await question_service_1.default.getQuestionById(parseInt(req.params.id), req.query.customer);
    if (!question) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'question not found!');
    }
    res.send({ data: question, message: 'question detail' });
});
const updateQuestion = (0, catchAsync_1.default)(async (req, res) => {
    const question = await question_service_1.default.updateQuestionById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    }, req.query.customer);
    // invalidate cache
    await (0, invalidateCache_1.default)('question_*');
    res.send({ data: question, message: 'question updated' });
});
const deleteQuestion = (0, catchAsync_1.default)(async (req, res) => {
    await question_service_1.default.deleteQuestionById(parseInt(req.params.id), req.query.customer);
    // invalidate cache
    await (0, invalidateCache_1.default)('question_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getQuestions,
    createQuestion,
    getQuestion,
    updateQuestion,
    deleteQuestion,
};
//# sourceMappingURL=question.controller.js.map