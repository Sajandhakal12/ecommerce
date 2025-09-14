"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getProducts = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
        name: joi_1.default.string().allow(''),
        category: joi_1.default.string(),
        brand: joi_1.default.string(),
        maxPrice: joi_1.default.number(),
        minPrice: joi_1.default.number(),
        variation: joi_1.default.string(),
        status: joi_1.default.string(),
        user: joi_1.default.number(),
    }),
};
const createProduct = {
    body: joi_1.default.object().keys({
        name: joi_1.default.string().required(),
        price: joi_1.default.number().required(),
        salePrice: joi_1.default.number().required(),
        description: joi_1.default.array().items(joi_1.default.object({ title: joi_1.default.string(), content: joi_1.default.string() })),
        quantity: joi_1.default.number().required(),
        slug: joi_1.default.string().required(),
        sku: joi_1.default.string(),
        brand: joi_1.default.number().allow(null),
        category: joi_1.default.array().items(joi_1.default.number()),
        variation: joi_1.default.array().required(),
        relatedProducts: joi_1.default.array().items(joi_1.default.number()),
        isEMIAvailable: joi_1.default.boolean(),
        gallery: joi_1.default.array(),
        image: joi_1.default.string(),
        height: joi_1.default.number(),
        width: joi_1.default.number(),
        length: joi_1.default.number(),
        unit: joi_1.default.string().allow(''),
        weight: joi_1.default.number(),
        weight_unit: joi_1.default.string().allow(''),
        isPublished: joi_1.default.boolean(),
        status: joi_1.default.string(),
    }),
};
const getProduct = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    query: joi_1.default.object().keys({
        user: joi_1.default.number(),
    }),
};
const updateProduct = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        name: joi_1.default.string(),
        price: joi_1.default.number(),
        salePrice: joi_1.default.number(),
        description: joi_1.default.array().items(joi_1.default.object({ title: joi_1.default.string(), content: joi_1.default.string() })),
        quantity: joi_1.default.number(),
        slug: joi_1.default.string(),
        sku: joi_1.default.string(),
        brand: joi_1.default.number().allow(null),
        category: joi_1.default.array().items(joi_1.default.number()),
        variation: joi_1.default.array(),
        relatedProducts: joi_1.default.array().items(joi_1.default.number()),
        isEMIAvailable: joi_1.default.boolean(),
        gallery: joi_1.default.array(),
        image: joi_1.default.string(),
        height: joi_1.default.number(),
        width: joi_1.default.number(),
        length: joi_1.default.number(),
        unit: joi_1.default.string().allow(''),
        weight: joi_1.default.number(),
        weight_unit: joi_1.default.string().allow(''),
        isPublished: joi_1.default.boolean(),
        status: joi_1.default.string(),
    })
        .min(1),
};
const deleteProduct = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getProducts,
    createProduct,
    getProduct,
    updateProduct,
    deleteProduct,
};
//# sourceMappingURL=product.validation.js.map