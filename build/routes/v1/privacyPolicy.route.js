"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const privacyPolicy_validation_1 = __importDefault(require("../../validations/privacyPolicy.validation"));
const privacyPolicy_controller_1 = __importDefault(require("../../controllers/privacyPolicy.controller"));
const router = express_1.default.Router();
router
    .route('/')
    .get((0, validate_1.default)(privacyPolicy_validation_1.default.getPrivacyPolicys), privacyPolicy_controller_1.default.getPrivacyPolicys)
    .post((0, auth_1.default)('create:privacyPolicy'), (0, validate_1.default)(privacyPolicy_validation_1.default.createPrivacyPolicy), privacyPolicy_controller_1.default.createPrivacyPolicy);
router
    .route('/:id')
    .get((0, validate_1.default)(privacyPolicy_validation_1.default.getPrivacyPolicy), privacyPolicy_controller_1.default.getPrivacyPolicy)
    .patch((0, auth_1.default)('update:privacyPolicy'), (0, validate_1.default)(privacyPolicy_validation_1.default.updatePrivacyPolicy), privacyPolicy_controller_1.default.updatePrivacyPolicy)
    .delete((0, auth_1.default)('delete:privacyPolicy'), (0, validate_1.default)(privacyPolicy_validation_1.default.deletePrivacyPolicy), privacyPolicy_controller_1.default.deletePrivacyPolicy);
exports.default = router;
/**
 * @swagger
 * components:
 *   schemas:
 *     PrivacyPolicy:
 *       type: object
 *       required:
 *               - title
 *               - content
 *       properties:
 *               title:
 *                  type: string
 *               content:
 *                  type: string
 *       example:
 *               title: vinco
 *               content: tamen
 */
/**
 * @swagger
 * tags:
 *   name: PrivacyPolicy
 *   description: PrivacyPolicy management and retrieval
 */
/**
 * @swagger
 * /privacyPolicy:
 *   post:
 *     summary: Create a privacyPolicy
 *     description: Only admins can create other users.
 *     tags: [PrivacyPolicy]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PrivacyPolicy'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/PrivacyPolicy'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all privacyPolicy
 *     description: Only admins can retrieve all privacyPolicy.
 *     tags: [PrivacyPolicy]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: User name
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *         description: sort by query in the form of field:desc/asc (ex. name:asc)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *         default: 10
 *         description: Maximum number of users
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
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
 *                     $ref: '#/components/schemas/PrivacyPolicy'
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
/**
 * @swagger
 * /privacyPolicy/{id}:
 *   get:
 *     summary: Get a privacyPolicy
 *     description: privacyPolicy.
 *     tags: [PrivacyPolicy]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: PrivacyPolicy id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/PrivacyPolicy'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a privacyPolicy
 *     description: privacyPolicy.
 *     tags: [PrivacyPolicy]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PrivacyPolicy'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/PrivacyPolicy'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   delete:
 *     summary: Delete a privacyPolicy
 *     description: privacyPolicy.
 *     tags: [PrivacyPolicy]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User id
 *     responses:
 *       "200":
 *         description: No content
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 */
//# sourceMappingURL=privacyPolicy.route.js.map