import express from 'express';
import auth from '../../middlewares/auth';
import validate from '../../middlewares/validate';

import orderController from '../../controllers/order.controller';
import orderValidation from '../../validations/order.validation';

const router = express.Router();

router
  .route('/')
  .get(auth('getAll:order'), validate(orderValidation.getOrders), orderController.getOrders)
  .post(auth('create:order'), validate(orderValidation.createOrder), orderController.createOrder);

router
  .route('/:id')
  .get(auth('get:order'), validate(orderValidation.getOrder), orderController.getOrder)
  .patch(auth('update:order'), validate(orderValidation.updateOrder), orderController.updateOrder)
  .delete(auth('delete:order'), validate(orderValidation.deleteOrder), orderController.deleteOrder);

router
  .route('/:id/changeStatus')
  .patch(auth('update:order'), validate(orderValidation.changeStatus), orderController.updateOrder);

export default router;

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
