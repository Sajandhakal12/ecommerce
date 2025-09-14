"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
// import { FILEFORMATS } from '../config/enum';
const isFileValid = (0, catchAsync_1.default)(async (req, res, next) => {
    if (req.file) {
        return next();
        // if (FILEFORMATS.IMAGE.includes(req.file.mimetype)) {
        //   if (req.file.size > 5 * 1024 * 1024) {
        //     return res.status(httpStatus.FORBIDDEN).json({ message: 'फाइल आकार नाघ्यो !' });
        //   }
        //   return next();
        // }
        // return res.status(httpStatus.FORBIDDEN).json({ message: 'अमान्य फाइल !' });
    }
    return res.status(http_status_1.status.FORBIDDEN).json({ message: 'File is required!' });
});
exports.default = {
    isFileValid,
};
//# sourceMappingURL=fileUpload.validation.js.map