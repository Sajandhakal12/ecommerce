"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getCarts = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        user: joi_1.default.number(),
    }),
};
const createCart = {
    body: joi_1.default.object().keys({
        user: joi_1.default.number().required(),
        product: joi_1.default.number().required(),
        quantity: joi_1.default.number().required(),
        variation: joi_1.default.object(),
    }),
};
const getCart = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const deleteCart = {
    query: joi_1.default.object().keys({
        user: joi_1.default.number(),
    }),
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getCarts,
    createCart,
    getCart,
    deleteCart,
};
//# sourceMappingURL=cart.validation.js.map