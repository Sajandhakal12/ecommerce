"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getCollections = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
        name: joi_1.default.string().allow(''),
        collectionType: joi_1.default.string().allow(''),
    }),
};
const createCollection = {
    body: joi_1.default.object().keys({
        name: joi_1.default.string().required(),
        description: joi_1.default.string(),
        order: joi_1.default.number(),
        image: joi_1.default.string(),
        products: joi_1.default.array(),
        isPublished: joi_1.default.boolean(),
        type: joi_1.default.string().allow(''),
        subTitle: joi_1.default.string().allow(''),
    }),
};
const getCollection = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateCollection = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        name: joi_1.default.string(),
        description: joi_1.default.string(),
        order: joi_1.default.number(),
        image: joi_1.default.string(),
        products: joi_1.default.array(),
        isPublished: joi_1.default.boolean(),
        type: joi_1.default.string().allow(''),
        subTitle: joi_1.default.string().allow(''),
    })
        .min(1),
};
const deleteCollection = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getCollections,
    createCollection,
    getCollection,
    updateCollection,
    deleteCollection,
};
//# sourceMappingURL=collection.validation.js.map