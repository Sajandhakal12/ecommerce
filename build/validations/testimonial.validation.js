"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getTestimonials = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
        author: joi_1.default.string().allow(''),
    }),
};
const createTestimonial = {
    body: joi_1.default.object().keys({
        content: joi_1.default.string().required(),
        author: joi_1.default.string().required(),
        position: joi_1.default.string(),
        company: joi_1.default.string(),
        published: joi_1.default.boolean(),
        image: joi_1.default.string(),
        isPublished: joi_1.default.boolean(),
    }),
};
const getTestimonial = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateTestimonial = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        content: joi_1.default.string(),
        author: joi_1.default.string(),
        position: joi_1.default.string(),
        company: joi_1.default.string(),
        published: joi_1.default.boolean(),
        image: joi_1.default.string(),
        isPublished: joi_1.default.boolean(),
    })
        .min(1),
};
const deleteTestimonial = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getTestimonials,
    createTestimonial,
    getTestimonial,
    updateTestimonial,
    deleteTestimonial,
};
//# sourceMappingURL=testimonial.validation.js.map