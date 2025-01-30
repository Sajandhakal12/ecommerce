
    import express from "express";
    import auth from "../../middlewares/auth";
    import validate from "../../middlewares/validate";

    import privacyPolicyValidation from "../../validations/privacyPolicy.validation";
    import privacyPolicyController from "../../controllers/privacyPolicy.controller";
  
    const router = express.Router();
  
    router
      .route("/")
      .get(auth("getAll:privacyPolicy"), validate(privacyPolicyValidation.getPrivacyPolicys), privacyPolicyController.getPrivacyPolicys)
      .post(
        auth("create:privacyPolicy"),
        validate(privacyPolicyValidation.createPrivacyPolicy),
        privacyPolicyController.createPrivacyPolicy
      );
  
    router
      .route("/:id")
      .get(auth("get:privacyPolicy"), validate(privacyPolicyValidation.getPrivacyPolicy), privacyPolicyController.getPrivacyPolicy)
      .patch(
        auth("update:privacyPolicy"),
        validate(privacyPolicyValidation.updatePrivacyPolicy),
        privacyPolicyController.updatePrivacyPolicy
      )
      .delete(
        auth("delete:privacyPolicy"),
        validate(privacyPolicyValidation.deletePrivacyPolicy),
        privacyPolicyController.deletePrivacyPolicy
      );
  
    export default router;


    
      /**
 * @swagger
 * components:
 *   schemas:
 *     PrivacyPolicy:
 *       type: object
 *       required:
 *               - title
 *               - content
 *       properties:
 *               title:
 *                  type: string
 *               content:
 *                  type: string
 *       example:
 *               title: vinco
 *               content: tamen
 */
 

  
    /**
   * @swagger
   * tags:
   *   name: PrivacyPolicy
   *   description: PrivacyPolicy management and retrieval
   */
  
  /**
   * @swagger
   * /privacyPolicy:
   *   post:
   *     summary: Create a privacyPolicy
   *     description: Only admins can create other users.
   *     tags: [PrivacyPolicy]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PrivacyPolicy'
   *     responses:
   *       "201":
   *         description: Created
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/PrivacyPolicy'
   *       "400":
   *         $ref: '#/components/responses/DuplicateEmail'
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *
   *   get:
   *     summary: Get all privacyPolicy
   *     description: Only admins can retrieve all privacyPolicy.
   *     tags: [PrivacyPolicy]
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
   *                     $ref: '#/components/schemas/PrivacyPolicy'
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
   * /privacyPolicy/{id}:
   *   get:
   *     summary: Get a privacyPolicy
   *     description: privacyPolicy.
   *     tags: [PrivacyPolicy]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: PrivacyPolicy id
   *     responses:
   *       "200":
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/PrivacyPolicy'
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *       "404":
   *         $ref: '#/components/responses/NotFound'
   *
   *   patch:
   *     summary: Update a privacyPolicy
   *     description: privacyPolicy.
   *     tags: [PrivacyPolicy]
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
   *             $ref: '#/components/schemas/PrivacyPolicy'
   *     responses:
   *       "200":
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/PrivacyPolicy'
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
   *     summary: Delete a privacyPolicy
   *     description: privacyPolicy.
   *     tags: [PrivacyPolicy]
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
    