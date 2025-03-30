import express from 'express';
import auth from '../../middlewares/auth';
import validate from '../../middlewares/validate';

import wishListValidation from '../../validations/wishList.validation';
import wishListController from '../../controllers/wishList.controller';

const router = express.Router();

router
  .route('/')
  .get(auth('getAll:wishList'), validate(wishListValidation.getWishLists), wishListController.getWishLists)
  .post(auth('create:wishList'), validate(wishListValidation.createWishList), wishListController.createWishList);

router
  .route('/:id')
  .get(auth('get:wishList'), validate(wishListValidation.getWishList), wishListController.getWishList)
  // .patch(auth('update:wishList'), validate(wishListValidation.updateWishList), wishListController.updateWishList)
  .delete(auth('delete:wishList'), validate(wishListValidation.deleteWishList), wishListController.deleteWishList);

export default router;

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
