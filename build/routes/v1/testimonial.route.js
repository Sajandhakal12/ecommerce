"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const testimonial_validation_1 = __importDefault(require("../../validations/testimonial.validation"));
const testimonial_controller_1 = __importDefault(require("../../controllers/testimonial.controller"));
const router = express_1.default.Router();
router
    .route('/')
    .get((0, validate_1.default)(testimonial_validation_1.default.getTestimonials), testimonial_controller_1.default.getTestimonials)
    .post((0, auth_1.default)('create:testimonial'), (0, validate_1.default)(testimonial_validation_1.default.createTestimonial), testimonial_controller_1.default.createTestimonial);
router
    .route('/:id')
    .get((0, validate_1.default)(testimonial_validation_1.default.getTestimonial), testimonial_controller_1.default.getTestimonial)
    .patch((0, auth_1.default)('update:testimonial'), (0, validate_1.default)(testimonial_validation_1.default.updateTestimonial), testimonial_controller_1.default.updateTestimonial)
    .delete((0, auth_1.default)('delete:testimonial'), (0, validate_1.default)(testimonial_validation_1.default.deleteTestimonial), testimonial_controller_1.default.deleteTestimonial);
exports.default = router;
/**
 * @swagger
 * components:
 *   schemas:
 *     Testimonial:
 *       type: object
 *       required:
 *               - content
 *               - author
 *       properties:
 *               content:
 *                  type: string
 *               author:
 *                  type: string
 *               position:
 *                  type: string
 *               company:
 *                  type: string
 *               published:
 *                  type: boolean
 *       example:
 *               content: appello
 *               author: pariatur
 *               position: crapula
 *               company: substantia
 *               published: undefined
 */
/**
 * @swagger
 * tags:
 *   name: Testimonial
 *   description: Testimonial management and retrieval
 */
/**
 * @swagger
 * /testimonial:
 *   post:
 *     summary: Create a testimonial
 *     description: Only admins can create other users.
 *     tags: [Testimonial]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Testimonial'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Testimonial'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all testimonial
 *     description: Only admins can retrieve all testimonial.
 *     tags: [Testimonial]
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
 *                     $ref: '#/components/schemas/Testimonial'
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
 * /testimonial/{id}:
 *   get:
 *     summary: Get a testimonial
 *     description: testimonial.
 *     tags: [Testimonial]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Testimonial id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Testimonial'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a testimonial
 *     description: testimonial.
 *     tags: [Testimonial]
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
 *             $ref: '#/components/schemas/Testimonial'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Testimonial'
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
 *     summary: Delete a testimonial
 *     description: testimonial.
 *     tags: [Testimonial]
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
//# sourceMappingURL=testimonial.route.js.map