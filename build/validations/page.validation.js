"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getPages = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer(),
        page: joi_1.default.number().integer(),
        name: joi_1.default.string().allow(''),
    }),
};
const createPage = {
    body: joi_1.default.object().keys({
        title: joi_1.default.string().required(),
        content: joi_1.default.string().required(),
        slug: joi_1.default.string().required(),
    }),
};
const getPage = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const getPageBySlug = {
    params: joi_1.default.object().keys({
        slug: joi_1.default.string().required(),
    }),
};
const updatePage = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object().keys({ title: joi_1.default.string(), content: joi_1.default.string(), slug: joi_1.default.string() }).min(1),
};
const deletePage = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getPages,
    createPage,
    getPage,
    updatePage,
    deletePage,
    getPageBySlug,
};
//# sourceMappingURL=page.validation.js.map