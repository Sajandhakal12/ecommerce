
    import express from "express";
    import auth from "../../middlewares/auth";
    import validate from "../../middlewares/validate";

    import reviewValidation from "../../validations/review.validation";
    import reviewController from "../../controllers/review.controller";
  
    const router = express.Router();
  
    router
      .route("/")
      .get(auth("getAll:review"), validate(reviewValidation.getReviews), reviewController.getReviews)
      .post(
        auth("create:review"),
        validate(reviewValidation.createReview),
        reviewController.createReview
      );
  
    router
      .route("/:id")
      .get(auth("get:review"), validate(reviewValidation.getReview), reviewController.getReview)
      .patch(
        auth("update:review"),
        validate(reviewValidation.updateReview),
        reviewController.updateReview
      )
      .delete(
        auth("delete:review"),
        validate(reviewValidation.deleteReview),
        reviewController.deleteReview
      );
  
    export default router;


    
      /**
 * @swagger
 * components:
 *   schemas:
 *     Review:
 *       type: object
 *       required:
 *               - user
 *               - product
 *               - rating
 *       properties:
 *               user:
 *                  type: number
 *               product:
 *                  type: number
 *               order:
 *                  type: number
 *               images:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *               rating:
 *                  type: number
 *               comment:
 *                  type: string
 *       example:
 *               user: undefined
 *               product: undefined
 *               order: undefined
 *               images: undefined
 *               rating: undefined
 *               comment: molestias
 */
 

  
    /**
   * @swagger
   * tags:
   *   name: Review
   *   description: Review management and retrieval
   */
  
  /**
   * @swagger
   * /review:
   *   post:
   *     summary: Create a review
   *     description: Only admins can create other users.
   *     tags: [Review]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Review'
   *     responses:
   *       "201":
   *         description: Created
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/Review'
   *       "400":
   *         $ref: '#/components/responses/DuplicateEmail'
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *
   *   get:
   *     summary: Get all review
   *     description: Only admins can retrieve all review.
   *     tags: [Review]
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
   *                     $ref: '#/components/schemas/Review'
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
   * /review/{id}:
   *   get:
   *     summary: Get a review
   *     description: review.
   *     tags: [Review]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: Review id
   *     responses:
   *       "200":
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/Review'
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *       "404":
   *         $ref: '#/components/responses/NotFound'
   *
   *   patch:
   *     summary: Update a review
   *     description: review.
   *     tags: [Review]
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
   *             $ref: '#/components/schemas/Review'
   *     responses:
   *       "200":
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/Review'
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
   *     summary: Delete a review
   *     description: review.
   *     tags: [Review]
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
    