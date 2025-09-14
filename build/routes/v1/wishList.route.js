"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const wishList_validation_1 = __importDefault(require("../../validations/wishList.validation"));
const wishList_controller_1 = __importDefault(require("../../controllers/wishList.controller"));
const router = express_1.default.Router();
router
    .route('/')
    .get((0, auth_1.default)('getAll:wishList'), (0, validate_1.default)(wishList_validation_1.default.getWishLists), wishList_controller_1.default.getWishLists)
    .post((0, auth_1.default)('create:wishList'), (0, validate_1.default)(wishList_validation_1.default.createWishList), wishList_controller_1.default.createWishList);
router
    .route('/:id')
    .get((0, auth_1.default)('get:wishList'), (0, validate_1.default)(wishList_validation_1.default.getWishList), wishList_controller_1.default.getWishList)
    // .patch(auth('update:wishList'), validate(wishListValidation.updateWishList), wishListController.updateWishList)
    .delete((0, auth_1.default)('delete:wishList'), (0, validate_1.default)(wishList_validation_1.default.deleteWishList), wishList_controller_1.default.deleteWishList);
exports.default = router;
/**
 * @swagger
 * components:
 *   schemas:
 *     WishList:
 *       type: object
 *       required:
 *               - user
 *               - product
 *       properties:
 *               user:
 *                  type: number
 *               product:
 *                  type: number
 *       example:
 *               user: undefined
 *               product: undefined
 */
/**
 * @swagger
 * tags:
 *   name: WishList
 *   description: WishList management and retrieval
 */
/**
 * @swagger
 * /wishList:
 *   post:
 *     summary: Create a wishList
 *     description: Only admins can create other users.
 *     tags: [WishList]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WishList'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/WishList'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all wishList
 *     description: Only admins can retrieve all wishList.
 *     tags: [WishList]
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
 *                     $ref: '#/components/schemas/WishList'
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
 * /wishList/{id}:
 *   get:
 *     summary: Get a wishList
 *     description: wishList.
 *     tags: [WishList]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: WishList id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/WishList'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a wishList
 *     description: wishList.
 *     tags: [WishList]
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
 *             $ref: '#/components/schemas/WishList'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/WishList'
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
 *     summary: Delete a wishList
 *     description: wishList.
 *     tags: [WishList]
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
//# sourceMappingURL=wishList.route.js.map