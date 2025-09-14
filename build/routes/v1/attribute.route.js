"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const attribute_validation_1 = __importDefault(require("../../validations/attribute.validation"));
const attribute_controller_1 = __importDefault(require("../../controllers/attribute.controller"));
const router = express_1.default.Router();
router
    .route('/')
    .get((0, validate_1.default)(attribute_validation_1.default.getAttributes), attribute_controller_1.default.getAttributes)
    .post((0, auth_1.default)('create:attribute'), (0, validate_1.default)(attribute_validation_1.default.createAttribute), attribute_controller_1.default.createAttribute);
router
    .route('/:id')
    .get((0, validate_1.default)(attribute_validation_1.default.getAttribute), attribute_controller_1.default.getAttribute)
    .patch((0, auth_1.default)('update:attribute'), (0, validate_1.default)(attribute_validation_1.default.updateAttribute), attribute_controller_1.default.updateAttribute)
    .delete((0, auth_1.default)('delete:attribute'), (0, validate_1.default)(attribute_validation_1.default.deleteAttribute), attribute_controller_1.default.deleteAttribute);
exports.default = router;
/**
 * @swagger
 * components:
 *   schemas:
 *     Attribute:
 *       type: object
 *       required:
 *               - name
 *               - code
 *               - type
 *               - isRequired
 *               - isFilterable
 *               - isPublished
 *               - options
 *       properties:
 *               name:
 *                  type: string
 *               code:
 *                  type: string
 *               type:
 *                  type: string
 *               options:
 *                  type: string
 *       example:
 *               name: officia
 *               code: cognomen
 *               type: vobis
 *               options: accusantium
 */
/**
 * @swagger
 * tags:
 *   name: Attribute
 *   description: Attribute management and retrieval
 */
/**
 * @swagger
 * /attribute:
 *   post:
 *     summary: Create a attribute
 *     description: Only admins can create other users.
 *     tags: [Attribute]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Attribute'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Attribute'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all attribute
 *     description: Only admins can retrieve all attribute.
 *     tags: [Attribute]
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
 *                     $ref: '#/components/schemas/Attribute'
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
 * /attribute/{id}:
 *   get:
 *     summary: Get a attribute
 *     description: attribute.
 *     tags: [Attribute]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Attribute id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Attribute'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a attribute
 *     description: attribute.
 *     tags: [Attribute]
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
 *             $ref: '#/components/schemas/Attribute'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Attribute'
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
 *     summary: Delete a attribute
 *     description: attribute.
 *     tags: [Attribute]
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
//# sourceMappingURL=attribute.route.js.map