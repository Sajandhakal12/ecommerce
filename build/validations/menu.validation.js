"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getMenus = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        parent: joi_1.default.boolean().default(false),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
        title: joi_1.default.string().allow(''),
    }),
};
const createMenu = {
    body: joi_1.default.object().keys({
        title: joi_1.default.string().required(),
        link: joi_1.default.string().allow(''),
        parent: joi_1.default.number().allow(null),
        order: joi_1.default.number(),
        products: joi_1.default.array().items(joi_1.default.number()),
        isPublished: joi_1.default.boolean(),
        type: joi_1.default.string().allow(''),
        collections: joi_1.default.array().items(joi_1.default.number()),
        categories: joi_1.default.array().items(joi_1.default.number()),
    }),
};
const getMenu = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateMenu = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        title: joi_1.default.string(),
        link: joi_1.default.string().allow(''),
        parent: joi_1.default.number().allow(null),
        order: joi_1.default.number(),
        products: joi_1.default.array().items(joi_1.default.number()),
        isPublished: joi_1.default.boolean(),
        type: joi_1.default.string().allow(''),
        collections: joi_1.default.array().items(joi_1.default.number()),
        categories: joi_1.default.array().items(joi_1.default.number()),
    })
        .min(1),
};
const deleteMenu = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getMenus,
    createMenu,
    getMenu,
    updateMenu,
    deleteMenu,
};
//# sourceMappingURL=menu.validation.js.map