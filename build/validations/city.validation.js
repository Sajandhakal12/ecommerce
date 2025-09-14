"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Joi = require('joi');
const getCitys = {
    query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
        name: Joi.string().allow(''),
        province: Joi.string().allow(''),
    }),
};
const createCity = {
    body: Joi.object().keys({ name: Joi.string().required(), province: Joi.string().required() }),
};
const getCity = {
    params: Joi.object().keys({
        id: Joi.number().required(),
    }),
};
const updateCity = {
    params: Joi.object().keys({
        id: Joi.number().required(),
    }),
    body: Joi.object().keys({ name: Joi.string(), province: Joi.string() }).min(1),
};
const deleteCity = {
    params: Joi.object().keys({
        id: Joi.number().required(),
    }),
};
exports.default = {
    getCitys,
    createCity,
    getCity,
    updateCity,
    deleteCity,
};
//# sourceMappingURL=city.validation.js.map