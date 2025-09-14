"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const fileUpload_controller_1 = __importDefault(require("../../controllers/fileUpload.controller"));
const fileUpload_validation_1 = __importDefault(require("../../validations/fileUpload.validation"));
const multer_config_1 = __importDefault(require("../../config/multer.config"));
const router = express_1.default.Router();
router.route('/').post(multer_config_1.default.single('file'), fileUpload_validation_1.default.isFileValid, fileUpload_controller_1.default.storeFile);
exports.default = router;
//# sourceMappingURL=fileupload.route.js.map