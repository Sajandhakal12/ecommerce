"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getBrands = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
        name: joi_1.default.string().allow(''),
    }),
};
const createBrand = {
    body: joi_1.default.object().keys({
        name: joi_1.default.string().required(),
        description: joi_1.default.string(),
        image: joi_1.default.string(),
        cover_image: joi_1.default.string(),
        isPublished: joi_1.default.boolean(),
    }),
};
const getBrand = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateBrand = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        name: joi_1.default.string(),
        description: joi_1.default.string(),
        image: joi_1.default.string(),
        cover_image: joi_1.default.string(),
        isPublished: joi_1.default.boolean(),
    })
        .min(1),
};
const deleteBrand = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getBrands,
    createBrand,
    getBrand,
    updateBrand,
    deleteBrand,
};
//# sourceMappingURL=brand.validation.js.map