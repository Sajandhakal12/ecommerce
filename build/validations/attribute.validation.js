"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const interfaces_1 = require("../interfaces");
const joi_1 = __importDefault(require("joi"));
const getAttributes = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
        isFilterable: joi_1.default.boolean(),
        name: joi_1.default.string().allow(''),
    }),
};
const createAttribute = {
    body: joi_1.default.object().keys({
        name: joi_1.default.string().required(),
        code: joi_1.default.string().required(),
        type: joi_1.default.string()
            .valid(...Object.values(interfaces_1.AttributeType))
            .required(),
        options: joi_1.default.array().required(),
        isRequired: joi_1.default.boolean(),
        isFilterable: joi_1.default.boolean(),
        isPublished: joi_1.default.boolean(),
    }),
};
const getAttribute = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updateAttribute = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object()
        .keys({
        name: joi_1.default.string(),
        code: joi_1.default.string(),
        type: joi_1.default.string().valid(...Object.values(interfaces_1.AttributeType)),
        options: joi_1.default.array(),
        isRequired: joi_1.default.boolean(),
        isFilterable: joi_1.default.boolean(),
        isPublished: joi_1.default.boolean(),
    })
        .min(1),
};
const deleteAttribute = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getAttributes,
    createAttribute,
    getAttribute,
    updateAttribute,
    deleteAttribute,
};
//# sourceMappingURL=attribute.validation.js.map