import express from 'express';
import auth from '../../middlewares/auth';
import validate from '../../middlewares/validate';

import couponValidation from '../../validations/coupon.validation';
import couponController from '../../controllers/coupon.controller';

const router = express.Router();

router
  .route('/')
  .get(auth('getAll:coupon'), validate(couponValidation.getCoupons), couponController.getCoupons)
  .post(auth('create:coupon'), validate(couponValidation.createCoupon), couponController.createCoupon);

router.route('/status/check').get(auth('get:coupon'), validate(couponValidation.statusCheck), couponController.statusCheck);

router
  .route('/:id')
  .get(auth('get:coupon'), validate(couponValidation.getCoupon), couponController.getCoupon)
  .patch(auth('update:coupon'), validate(couponValidation.updateCoupon), couponController.updateCoupon)
  .delete(auth('delete:coupon'), validate(couponValidation.deleteCoupon), couponController.deleteCoupon);

export default router;

/**
 * @swagger
 * components:
 *   schemas:
 *     Coupon:
 *       type: object
 *       required:
 *               - code
 *       properties:
 *               code:
 *                  type: string
 *               discountAmount:
 *                  type: number
 *               discountPercentage:
 *                  type: number
 *               minPurchaseAmount:
 *                  type: number
 *               maxUsage:
 *                  type: number
 *               maxUsagePerUser:
 *                  type: number
 *               expiresAt:
 *                  type: string
 *       example:
 *               code: casus
 *               discountAmount: undefined
 *               discountPercentage: undefined
 *               minPurchaseAmount: undefined
 *               maxUsage: undefined
 *               maxUsagePerUser: undefined
 *               expiresAt: demens
 */

/**
 * @swagger
 * tags:
 *   name: Coupon
 *   description: Coupon management and retrieval
 */

/**
 * @swagger
 * /coupon:
 *   post:
 *     summary: Create a coupon
 *     description: Only admins can create other users.
 *     tags: [Coupon]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Coupon'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Coupon'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all coupon
 *     description: Only admins can retrieve all coupon.
 *     tags: [Coupon]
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
 *                     $ref: '#/components/schemas/Coupon'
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
 * /coupon/{id}:
 *   get:
 *     summary: Get a coupon
 *     description: coupon.
 *     tags: [Coupon]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Coupon id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Coupon'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a coupon
 *     description: coupon.
 *     tags: [Coupon]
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
 *             $ref: '#/components/schemas/Coupon'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Coupon'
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
 *     summary: Delete a coupon
 *     description: coupon.
 *     tags: [Coupon]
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
