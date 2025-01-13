"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const category_validation_1 = __importDefault(require("../../validations/category.validation"));
const category_controller_1 = __importDefault(require("../../controllers/category.controller"));
const router = express_1.default.Router();
router
    .route('/')
    .get((0, auth_1.default)('getAll:category'), (0, validate_1.default)(category_validation_1.default.getCategorys), category_controller_1.default.getCategorys)
    .post((0, auth_1.default)('create:category'), (0, validate_1.default)(category_validation_1.default.createCategory), category_controller_1.default.createCategory);
router
    .route('/:id')
    .get((0, auth_1.default)('get:category'), (0, validate_1.default)(category_validation_1.default.getCategory), category_controller_1.default.getCategory)
    .patch((0, auth_1.default)('update:category'), (0, validate_1.default)(category_validation_1.default.updateCategory), category_controller_1.default.updateCategory)
    .delete((0, auth_1.default)('delete:category'), (0, validate_1.default)(category_validation_1.default.deleteCategory), category_controller_1.default.deleteCategory);
exports.default = router;
/**
 * @swagger
 * components:
 *   schemas:
 *     undefined:
 *       type: object
 *       required:
 *               - image
 *               - name
 *               - slug
 *               - details
 *               - iconName
 *               - type
 *       properties:
 *               image:
 *                  type: string
 *               name:
 *                  type: string
 *               slug:
 *                  type: string
 *               details:
 *                  type: string
 *               iconName:
 *                  type: string
 *               type:
 *                  type: string
 *               parentCategory:
 *                  type: number
 *       example:
 *               image: corporis
 *               name: coma
 *               slug: cubicularis
 *               details: catena
 *               iconName: desparatus
 *               type: adsidue
 *               parentCategory: undefined
 */
/**
 * @swagger
 * tags:
 *   name: Category
 *   description: Category management and retrieval
 */
/**
 * @swagger
 * /category:
 *   post:
 *     summary: Create a category
 *     description: Only admins can create other users.
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Category'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Category'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all category
 *     description: Only admins can retrieve all category.
 *     tags: [Category]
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
 *                     $ref: '#/components/schemas/Category'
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
 * /category/{id}:
 *   get:
 *     summary: Get a category
 *     description: category.
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Category id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Category'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a category
 *     description: category.
 *     tags: [Category]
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
 *             $ref: '#/components/schemas/Category'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Category'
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
 *     summary: Delete a category
 *     description: category.
 *     tags: [Category]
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
//# sourceMappingURL=category.route.js.map