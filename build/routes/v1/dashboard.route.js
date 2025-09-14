"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const dashboard_validation_1 = __importDefault(require("../../validations/dashboard.validation"));
const dashboard_controller_1 = __importDefault(require("../../controllers/dashboard.controller"));
const router = express_1.default.Router();
router.route('/').get((0, validate_1.default)(dashboard_validation_1.default.getDashboard), dashboard_controller_1.default.getDashboardStats);
exports.default = router;
/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard management and retrieval
 */
/**
 * @swagger
 * /dashboard:
 *   get:
 *     summary: Get all dashboard
 *     description: Only admins can retrieve all dashboard.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 */
//# sourceMappingURL=dashboard.route.js.map