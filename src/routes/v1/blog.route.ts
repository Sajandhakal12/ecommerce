import express from 'express';
import auth from '../../middlewares/auth';
import validate from '../../middlewares/validate';

import blogValidation from '../../validations/blog.validation';
import blogController from '../../controllers/blog.controller';

const router = express.Router();

router
  .route('/')
  .get(auth('getAll:blog'), validate(blogValidation.getBlogs), blogController.getBlogs)
  .post(auth('create:blog'), validate(blogValidation.createBlog), blogController.createBlog);

router
  .route('/:id')
  .get(auth('get:blog'), validate(blogValidation.getBlog), blogController.getBlog)
  .patch(auth('update:blog'), validate(blogValidation.updateBlog), blogController.updateBlog)
  .delete(auth('delete:blog'), validate(blogValidation.deleteBlog), blogController.deleteBlog);

export default router;

/**
 * @swagger
 * components:
 *   schemas:
 *     Blog:
 *       type: object
 *       required:
 *               - title
 *               - content
 *               - author
 *       properties:
 *               title:
 *                  type: string
 *               content:
 *                  type: string
 *               author:
 *                  type: string
 *               metaTitle:
 *                  type: string
 *               metaDescription:
 *                  type: string
 *               metaKeywords:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *               slug:
 *                  type: string
 *               published:
 *                  type: boolean
 *       example:
 *               title: caput
 *               content: vere
 *               author: ante
 *               metaTitle: adflicto
 *               metaDescription: conspergo
 *               metaKeywords: undefined
 *               slug: porro
 *               published: undefined
 */

/**
 * @swagger
 * tags:
 *   name: Blog
 *   description: Blog management and retrieval
 */

/**
 * @swagger
 * /blog:
 *   post:
 *     summary: Create a blog
 *     description: Only admins can create other users.
 *     tags: [Blog]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Blog'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Blog'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all blog
 *     description: Only admins can retrieve all blog.
 *     tags: [Blog]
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
 *                     $ref: '#/components/schemas/Blog'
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
 * /blog/{id}:
 *   get:
 *     summary: Get a blog
 *     description: blog.
 *     tags: [Blog]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Blog id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Blog'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a blog
 *     description: blog.
 *     tags: [Blog]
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
 *             $ref: '#/components/schemas/Blog'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Blog'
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
 *     summary: Delete a blog
 *     description: blog.
 *     tags: [Blog]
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
