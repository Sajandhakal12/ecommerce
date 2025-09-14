"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getFaqs = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
    }),
};
const createFaq = {
    body: joi_1.default.object().keys({
        question: joi_1.default.string().required(),
        answer: joi_1.default.string().required(),
        isPublished: joi_1.default.boolean(),
    }),
};
const getFaq = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateFaq = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object().keys({ question: joi_1.default.string(), answer: joi_1.default.string(), isPublished: joi_1.default.boolean() }).min(1),
};
const deleteFaq = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getFaqs,
    createFaq,
    getFaq,
    updateFaq,
    deleteFaq,
};
//# sourceMappingURL=faq.validation.js.map