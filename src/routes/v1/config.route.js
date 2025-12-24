const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');

const configController = require('../../controllers/config.controller');
const configValidation = require('../../validations/config.validation');

const router = express.Router();

router
  .route('/')
  .get(configController.getConfig)
  .post(auth('create:config'), validate(configValidation.createConfig), configController.createConfig);

module.exports = router;

/**
 * @swagger
 * components:
 *   schemas:
 *     Config:
 *       type: object
 *       required:

 *       properties:
 *               copyrightText:
 *                  type: string
 *               logoUrl:
 *                  type: string
 *               phoneNumber:
 *                  type: string
 *               email:
 *                  type: string
 *               socialMediaLinks:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *               quickLinks:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *       example:
 *               copyrightText: dedico
 *               logoUrl: acer
 *               phoneNumber: vinitor
 *               email: attollo
 *               socialMediaLinks: undefined
 *               quickLinks: undefined
 */

/**
 * @swagger
 * tags:
 *   name: Config
 *   description: Config management and retrieval
 */

/**
 * @swagger
 * /config:
 *   post:
 *     summary: Create a config
 *     description: Only admins can create other users.
 *     tags: [Config]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Config'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Config'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all config
 *     description: Only admins can retrieve all config.
 *     tags: [Config]
 *     security:
 *       - bearerAuth: []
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
 *                     $ref: '#/components/schemas/Config'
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
