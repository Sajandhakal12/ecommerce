
    import express from "express";
    import auth from "../../middlewares/auth";
    import validate from "../../middlewares/validate";

    import vendorValidation from "../../validations/vendor.validation";
    import vendorController from "../../controllers/vendor.controller";
  
    const router = express.Router();
  
    router
      .route("/")
      .get(auth("getAll:vendor"), validate(vendorValidation.getVendors), vendorController.getVendors)
      .post(
        auth("create:vendor"),
        validate(vendorValidation.createVendor),
        vendorController.createVendor
      );
  
    router
      .route("/:id")
      .get(auth("get:vendor"), validate(vendorValidation.getVendor), vendorController.getVendor)
      .patch(
        auth("update:vendor"),
        validate(vendorValidation.updateVendor),
        vendorController.updateVendor
      )
      .delete(
        auth("delete:vendor"),
        validate(vendorValidation.deleteVendor),
        vendorController.deleteVendor
      );
  
    export default router;


    
      /**
 * @swagger
 * components:
 *   schemas:
 *     Vendor:
 *       type: object
 *       required:
 *               - name
 *               - slug
 *               - owner
 *       properties:
 *               name:
 *                  type: string
 *               slug:
 *                  type: string
 *               description:
 *                  type: string
 *               logo:
 *                  type: string
 *               cover_image:
 *                  type: string
 *               owner:
 *                  type: number
 *       example:
 *               name: cultellus
 *               slug: cometes
 *               description: subseco
 *               logo: suus
 *               cover_image: delectatio
 *               owner: undefined
 */
 

  
    /**
   * @swagger
   * tags:
   *   name: Vendor
   *   description: Vendor management and retrieval
   */
  
  /**
   * @swagger
   * /vendor:
   *   post:
   *     summary: Create a vendor
   *     description: Only admins can create other users.
   *     tags: [Vendor]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Vendor'
   *     responses:
   *       "201":
   *         description: Created
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/Vendor'
   *       "400":
   *         $ref: '#/components/responses/DuplicateEmail'
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *
   *   get:
   *     summary: Get all vendor
   *     description: Only admins can retrieve all vendor.
   *     tags: [Vendor]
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
   *                     $ref: '#/components/schemas/Vendor'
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
   * /vendor/{id}:
   *   get:
   *     summary: Get a vendor
   *     description: vendor.
   *     tags: [Vendor]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: Vendor id
   *     responses:
   *       "200":
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/Vendor'
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *       "404":
   *         $ref: '#/components/responses/NotFound'
   *
   *   patch:
   *     summary: Update a vendor
   *     description: vendor.
   *     tags: [Vendor]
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
   *             $ref: '#/components/schemas/Vendor'
   *     responses:
   *       "200":
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/Vendor'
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
   *     summary: Delete a vendor
   *     description: vendor.
   *     tags: [Vendor]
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
    