"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const order_controller_1 = __importDefault(require("../../controllers/order.controller"));
const order_validation_1 = __importDefault(require("../../validations/order.validation"));
const router = express_1.default.Router();
router
    .route('/')
    .get((0, auth_1.default)('getAll:order'), (0, validate_1.default)(order_validation_1.default.getOrders), order_controller_1.default.getOrders)
    .post((0, auth_1.default)('create:order'), (0, validate_1.default)(order_validation_1.default.createOrder), order_controller_1.default.createOrder);
router
    .route('/:id')
    .get((0, auth_1.default)('get:order'), (0, validate_1.default)(order_validation_1.default.getOrder), order_controller_1.default.getOrder)
    .patch((0, auth_1.default)('update:order'), (0, validate_1.default)(order_validation_1.default.updateOrder), order_controller_1.default.updateOrder)
    .delete((0, auth_1.default)('delete:order'), (0, validate_1.default)(order_validation_1.default.deleteOrder), order_controller_1.default.deleteOrder);
router
    .route('/:id/changeStatus')
    .patch((0, auth_1.default)('update:order'), (0, validate_1.default)(order_validation_1.default.changeStatus), order_controller_1.default.updateOrder);
exports.default = router;
/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       required:
 *               - customer
 *               - paymentStatus
 *               - amount
 *               - paidTotal
 *               - paymentGateway
 *       properties:
 *               customer:
 *                  type: number
 *               paymentStatus:
 *                  type: string
 *               amount:
 *                  type: number
 *               paidTotal:
 *                  type: number
 *               paymentGateway:
 *                  type: string
 *               coupon:
 *                  type: number
 *               shop:
 *                  type: number
 *               discount:
 *                  type: number
 *               deliveryFee:
 *                  type: number
 *               orderStatus:
 *                  type:string
 *               products:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *               billingAddress:
 *                  type: string
 *       example:
 *               customer: undefined
 *               paymentStatus: non
 *               amount: undefined
 *               paidTotal: undefined
 *               paymentGateway: conservo
 *               coupon: undefined
 *               shop: undefined
 *               discount: undefined
 *               deliveryFee: undefined
 *               products: undefined
 *               billingAddress: cibus
 */
/**
 * @swagger
 * tags:
 *   name: Order
 *   description: Order management and retrieval
 */
/**
 * @swagger
 * /order:
 *   post:
 *     summary: Create a order
 *     description: Only admins can create other users.
 *     tags: [Order]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Order'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Order'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all order
 *     description: Only admins can retrieve all order.
 *     tags: [Order]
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
 *                     $ref: '#/components/schemas/Order'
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
 * /order/{id}:
 *   get:
 *     summary: Get a order
 *     description: order.
 *     tags: [Order]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Order id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Order'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a order
 *     description: order.
 *     tags: [Order]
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
 *             $ref: '#/components/schemas/Order'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Order'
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
 *     summary: Delete a order
 *     description: order.
 *     tags: [Order]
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
//# sourceMappingURL=order.route.js.map