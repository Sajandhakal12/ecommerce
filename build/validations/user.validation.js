"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const custom_validation_1 = require("./custom.validation");
const createUser = {
    body: joi_1.default.object().keys({
        email: joi_1.default.string().required().email(),
        password: joi_1.default.string().required().custom(custom_validation_1.password),
        name: joi_1.default.string().required(),
        role: joi_1.default.string().required().valid('user', 'admin'),
    }),
};
const getUsers = {
    query: joi_1.default.object().keys({
        name: joi_1.default.string(),
        role: joi_1.default.string(),
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
    }),
};
const getUser = {
    params: joi_1.default.object().keys({
        userId: joi_1.default.number(),
    }),
};
const updateUser = {
    params: joi_1.default.object().keys({
        userId: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        email: joi_1.default.string().email(),
        password: joi_1.default.string().custom(custom_validation_1.password),
        name: joi_1.default.string(),
    })
        .min(1),
};
const updateMe = {
    body: joi_1.default.object()
        .keys({
        email: joi_1.default.string().email(),
        password: joi_1.default.string().custom(custom_validation_1.password),
        name: joi_1.default.string(),
    })
        .min(1),
};
const deleteUser = {
    params: joi_1.default.object().keys({
        userId: joi_1.default.number(),
    }),
};
exports.default = {
    createUser,
    getUsers,
    getUser,
    updateUser,
    deleteUser,
    updateMe,
};
//# sourceMappingURL=user.validation.js.map