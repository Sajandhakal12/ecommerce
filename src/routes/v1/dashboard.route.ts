import express from 'express';
import auth from '../../middlewares/auth';
import validate from '../../middlewares/validate';

import dashboardValidation from '../../validations/dashboard.validation';
import dashboardController from '../../controllers/dashboard.controller';

const router = express.Router();

router.route('/').get(validate(dashboardValidation.getDashboard), dashboardController.getDashboardStats);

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
 */
