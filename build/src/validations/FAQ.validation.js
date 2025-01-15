"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Joi = require('joi');
const getFAQs = {
    query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
    }),
};
const createFAQ = {
    body: Joi.object().keys({ question: Joi.string().required(), answer: Joi.string().required() }),
};
const getFAQ = {
    params: Joi.object().keys({
        id: Joi.number().required(),
    }),
};
const updateFAQ = {
    params: Joi.object().keys({
        id: Joi.number().required(),
    }),
    body: Joi.object().keys({ question: Joi.string(), answer: Joi.string() }).min(1),
};
const deleteFAQ = {
    params: Joi.object().keys({
        id: Joi.number().required(),
    }),
};
exports.default = {
    getFAQs,
    createFAQ,
    getFAQ,
    updateFAQ,
    deleteFAQ,
};
//# sourceMappingURL=FAQ.validation.js.map