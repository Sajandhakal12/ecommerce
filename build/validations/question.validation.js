"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getQuestions = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
    }),
};
const createQuestion = {
    body: joi_1.default.object().keys({
        question: joi_1.default.string().required(),
        customer: joi_1.default.number().required(),
        product: joi_1.default.number().required(),
    }),
};
const getQuestion = {
    query: joi_1.default.object().keys({
        customer: joi_1.default.number(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateQuestion = {
    query: joi_1.default.object().keys({
        customer: joi_1.default.number(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({ question: joi_1.default.string(), customer: joi_1.default.number(), product: joi_1.default.number(), answer: joi_1.default.string() })
        .min(1),
};
const deleteQuestion = {
    query: joi_1.default.object().keys({
        customer: joi_1.default.number(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getQuestions,
    createQuestion,
    getQuestion,
    updateQuestion,
    deleteQuestion,
};
//# sourceMappingURL=question.validation.js.map