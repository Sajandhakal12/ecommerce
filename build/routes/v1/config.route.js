"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const config_validation_1 = __importDefault(require("../../validations/config.validation"));
const config_controller_1 = __importDefault(require("../../controllers/config.controller"));
const router = express_1.default.Router();
router
    .route('/')
    .get(config_controller_1.default.getConfig)
    .post((0, auth_1.default)('create:config'), (0, validate_1.default)(config_validation_1.default.createConfig), config_controller_1.default.createConfig);
exports.default = router;
/**
 * @swagger
 * components:
 *   schemas:
 *     Config:
 *       type: object
 *       required:

 *       properties:
 *               copyrightText:
 *                  type: string
 *               logoUrl:
 *                  type: string
 *               phoneNumber:
 *                  type: string
 *               email:
 *                  type: string
 *               socialMediaLinks:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *               quickLinks:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *       example:
 *               copyrightText: dedico
 *               logoUrl: acer
 *               phoneNumber: vinitor
 *               email: attollo
 *               socialMediaLinks: undefined
 *               quickLinks: undefined
 */
/**
 * @swagger
 * tags:
 *   name: Config
 *   description: Config management and retrieval
 */
/**
 * @swagger
 * /config:
 *   post:
 *     summary: Create a config
 *     description: Only admins can create other users.
 *     tags: [Config]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Config'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Config'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all config
 *     description: Only admins can retrieve all config.
 *     tags: [Config]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 results:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Config'
 *                 page:
 *                   type: integer
 *                   example: 1
 *                 limit:
 *                   type: integer
 *                   example: 10
 *                 totalPages:
 *                   type: integer
 *                   example: 1
 *                 totalResults:
 *                   type: integer
 *                   example: 1
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 */
//# sourceMappingURL=config.route.js.map