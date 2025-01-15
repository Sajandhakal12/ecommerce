"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Joi = require('joi');
const getCategorys = {
    query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
    }),
};
const createCategory = {
    body: Joi.object().keys({
        image: Joi.string().required(),
        name: Joi.string().required(),
        slug: Joi.string().required(),
        details: Joi.string().required(),
        iconName: Joi.string().required(),
        type: Joi.string().required(),
        parentCategory: Joi.number(),
    }),
};
const getCategory = {
    params: Joi.object().keys({
        id: Joi.number().required(),
    }),
};
const updateCategory = {
    params: Joi.object().keys({
        id: Joi.number().required(),
    }),
    body: Joi.object()
        .keys({
        image: Joi.string(),
        name: Joi.string(),
        slug: Joi.string(),
        details: Joi.string(),
        iconName: Joi.string(),
        type: Joi.string(),
        parentCategory: Joi.number(),
    })
        .min(1),
};
const deleteCategory = {
    params: Joi.object().keys({
        id: Joi.number().required(),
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