"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getReviews = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
    }),
};
const createReview = {
    body: joi_1.default.object().keys({
        user: joi_1.default.number().required(),
        product: joi_1.default.number().required(),
        order: joi_1.default.number(),
        images: joi_1.default.array(),
        rating: joi_1.default.number().required(),
        comment: joi_1.default.string(),
    }),
};
const getReview = {
    query: joi_1.default.object().keys({
        user: joi_1.default.number(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateReview = {
    query: joi_1.default.object().keys({
        user: joi_1.default.number(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        user: joi_1.default.number(),
        product: joi_1.default.number(),
        order: joi_1.default.number(),
        images: joi_1.default.array(),
        rating: joi_1.default.number(),
        comment: joi_1.default.string().allow(''),
    })
        .min(1),
};
const deleteReview = {
    query: joi_1.default.object().keys({
        user: joi_1.default.number(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getReviews,
    createReview,
    getReview,
    updateReview,
    deleteReview,
};
//# sourceMappingURL=review.validation.js.map