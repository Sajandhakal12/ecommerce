import express from 'express';
import validate from '../../middlewares/validate';

import auth from 'src/middlewares/auth';
import dashboardController from '../../controllers/dashboard.controller';
import dashboardValidation from '../../validations/dashboard.validation';

const router = express.Router();

router
  .route('/')
  .get(auth('get:dashboard'), validate(dashboardValidation.getDashboard), dashboardController.getDashboardStats);
router.route('/shop').get(dashboardController.getDashboardStats);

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
