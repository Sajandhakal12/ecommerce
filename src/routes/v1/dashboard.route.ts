import express from 'express';
import auth from '../../middlewares/auth';
import validate from '../../middlewares/validate';

import dashboardValidation from '../../validations/dashboard.validation';
import dashboardController from '../../controllers/dashboard.controller';

const router = express.Router();

router
  .route('/')
  .get(auth('get:dashboard'), validate(dashboardValidation.getDashboard), dashboardController.getDashboardStats);

export default router;

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard management and retrieval
 */

/**
 * @swagger
 * /dashboard:
 *   get:
 *     summary: Get all dashboard
 *     description: Only admins can retrieve all dashboard.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: User name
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
 *                     $ref: '#/components/schemas/Dashboard'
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
