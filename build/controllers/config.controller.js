"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const config_service_1 = __importDefault(require("../services/config.service"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const createConfig = (0, catchAsync_1.default)(async (req, res) => {
    const config = await config_service_1.default.createConfig({
        ...req.body,
        createdBy: req.user.id,
    });
    res.status(http_status_1.status.CREATED).send({ data: config, message: 'config created' });
});
const getConfig = (0, catchAsync_1.default)(async (req, res) => {
    const config = await config_service_1.default.getConfig();
    if (!config) {
        res.send({ data: {}, message: 'config detail' });
    }
    res.send({ data: config, message: 'config detail' });
});
exports.default = {
    createConfig,
    getConfig,
};
//# sourceMappingURL=config.controller.js.map