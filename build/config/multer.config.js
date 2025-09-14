"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
const storage = multer_1.default.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        // Sanitize the filename to remove spaces and special characters
        const originalName = file.originalname;
        // Remove spaces and replace with underscores
        const sanitizedName = originalName.replace(/\s+/g, '_');
        // Remove special characters (keep only alphanumeric, dots, underscores, and hyphens)
        const cleanName = sanitizedName.replace(/[^a-zA-Z0-9._-]/g, '');
        // Create a unique filename with timestamp
        const uniqueName = `${Date.now()}_${cleanName}`;
        cb(null, uniqueName);
    },
});
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
});
exports.default = upload;
//# sourceMappingURL=multer.config.js.map