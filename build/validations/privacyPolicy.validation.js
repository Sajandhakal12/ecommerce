"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const getPrivacyPolicys = {
    query: joi_1.default.object().keys({
        sortBy: joi_1.default.string(),
        limit: joi_1.default.number().integer().default(10),
        page: joi_1.default.number().integer().default(1),
        type: joi_1.default.string().valid('all', 'published', 'unpublished'),
    }),
};
const createPrivacyPolicy = {
    body: joi_1.default.object().keys({ title: joi_1.default.string().required(), content: joi_1.default.string().required(), isPublished: joi_1.default.boolean() }),
};
const getPrivacyPolicy = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
const updatePrivacyPolicy = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
    body: joi_1.default.object().keys({ title: joi_1.default.string(), content: joi_1.default.string(), isPublished: joi_1.default.boolean() }).min(1),
};
const deletePrivacyPolicy = {
    params: joi_1.default.object().keys({
        id: joi_1.default.number().required(),
    }),
};
exports.default = {
    getPrivacyPolicys,
    createPrivacyPolicy,
    getPrivacyPolicy,
    updatePrivacyPolicy,
    deletePrivacyPolicy,
};
//# sourceMappingURL=privacyPolicy.validation.js.map