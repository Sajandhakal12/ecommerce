"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getBlogs = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
        title: joi_1.default.string().allow(''),
    }),
};
const createBlog = {
    body: joi_1.default.object().keys({
        title: joi_1.default.string().required(),
        content: joi_1.default.string().required(),
        author: joi_1.default.string().required(),
        image: joi_1.default.string(),
        metaTitle: joi_1.default.string(),
        metaDescription: joi_1.default.string(),
        metaKeywords: joi_1.default.array(),
        slug: joi_1.default.string(),
        isPublished: joi_1.default.boolean(),
    }),
};
const getBlog = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateBlog = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        title: joi_1.default.string(),
        content: joi_1.default.string(),
        author: joi_1.default.string(),
        image: joi_1.default.string(),
        metaTitle: joi_1.default.string(),
        metaDescription: joi_1.default.string(),
        metaKeywords: joi_1.default.array(),
        slug: joi_1.default.string(),
        isPublished: joi_1.default.boolean(),
    })
        .min(1),
};
const deleteBlog = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getBlogs,
    createBlog,
    getBlog,
    updateBlog,
    deleteBlog,
};
//# sourceMappingURL=blog.validation.js.map