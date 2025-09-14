"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const createConfig = {
    body: joi_1.default.object().keys({
        copyrightText: joi_1.default.string().allow(''),
        logoUrl: joi_1.default.string().allow(''),
        phoneNumber: joi_1.default.string().allow(''),
        email: joi_1.default.string().allow(''),
        salesEmail: joi_1.default.string().allow(''),
        whatsapp: joi_1.default.string().allow(''),
        latitude: joi_1.default.number().allow(null),
        longitude: joi_1.default.number().allow(null),
        address: joi_1.default.string().allow(''),
        socialMediaLinks: joi_1.default.array().items(joi_1.default.object({
            name: joi_1.default.string(),
            url: joi_1.default.string(),
            icon: joi_1.default.string(),
        })),
        quickLinks: joi_1.default.array().items(joi_1.default.object({
            name: joi_1.default.string().required(),
            lists: joi_1.default.array()
                .items(joi_1.default.object({
                label: joi_1.default.string().required(),
                url: joi_1.default.string().required(),
            }))
                .required(),
        })),
        heroSection: joi_1.default.array().items(joi_1.default.object({
            backgroundImage: joi_1.default.string(),
            image: joi_1.default.string(),
            title: joi_1.default.string(),
            subTitle: joi_1.default.string(),
            link: joi_1.default.string(),
            buttonText: joi_1.default.string(),
        })),
    }),
};
exports.default = {
    createConfig,
};
//# sourceMappingURL=config.validation.js.map