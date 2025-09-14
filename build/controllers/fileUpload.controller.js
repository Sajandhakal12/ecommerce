"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
/*
  store Task
*/
const storeFile = (0, catchAsync_1.default)(async (req, res) => {
    const { file } = req;
    if (file) {
        res.send({
            data: `https://${req.hostname}/api/${file.path}`,
        });
    }
    else {
        res.send({});
    }
});
exports.default = {
    storeFile,
};
//# sourceMappingURL=fileUpload.controller.js.map