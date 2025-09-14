"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getCategorys = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
        name: joi_1.default.string().allow(''),
    }),
};
const createCategory = {
    body: joi_1.default.object().keys({
        image: joi_1.default.string().required(),
        name: joi_1.default.string().required(),
        slug: joi_1.default.string().required(),
        details: joi_1.default.string().required(),
        iconName: joi_1.default.string().required(),
        type: joi_1.default.string().required(),
        parentCategory: joi_1.default.number().allow(null),
        isPublished: joi_1.default.boolean(),
    }),
};
const getCategory = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateCategory = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        image: joi_1.default.string(),
        name: joi_1.default.string(),
        slug: joi_1.default.string(),
        details: joi_1.default.string(),
        iconName: joi_1.default.string(),
        type: joi_1.default.string(),
        parentCategory: joi_1.default.number().allow(null),
        isPublished: joi_1.default.boolean(),
    })
        .min(1),
};
const deleteCategory = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getCategorys,
    createCategory,
    getCategory,
    updateCategory,
    deleteCategory,
};
//# sourceMappingURL=category.validation.js.map