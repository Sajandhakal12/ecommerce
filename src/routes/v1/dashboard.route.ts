import express from 'express';
import validate from '../../middlewares/validate';

import dashboardController from '../../controllers/dashboard.controller';
import auth from '../../middlewares/auth';
import ignoreAuth from '../../middlewares/ignoreAuth';
import dashboardValidation from '../../validations/dashboard.validation';

const router = express.Router();

router
  .route('/')
  .get(auth('get:dashboard'), validate(dashboardValidation.getDashboard), dashboardController.getDashboardStats);
router.route('/shop').get(ignoreAuth(), dashboardController.getDashboardStats);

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
