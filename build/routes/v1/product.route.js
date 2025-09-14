"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const product_validation_1 = __importDefault(require("../../validations/product.validation"));
const product_controller_1 = __importDefault(require("../../controllers/product.controller"));
const router = express_1.default.Router();
router
    .route('/')
    .get((0, validate_1.default)(product_validation_1.default.getProducts), product_controller_1.default.getProducts)
    .post((0, auth_1.default)('create:product'), (0, validate_1.default)(product_validation_1.default.createProduct), product_controller_1.default.createProduct);
router.route('/topSelling').get(product_controller_1.default.topSelling);
router
    .route('/:id')
    .get((0, validate_1.default)(product_validation_1.default.getProduct), product_controller_1.default.getProduct)
    .patch((0, auth_1.default)('update:product'), (0, validate_1.default)(product_validation_1.default.updateProduct), product_controller_1.default.updateProduct)
    .delete((0, auth_1.default)('delete:product'), (0, validate_1.default)(product_validation_1.default.deleteProduct), product_controller_1.default.deleteProduct);
exports.default = router;
/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *               - name
 *               - price
 *               - salePrice
 *               - quantity
 *               - slug
 *               - category
 *               - variation
 *       properties:
 *               name:
 *                  type: string
 *               price:
 *                  type: number
 *               salePrice:
 *                  type: number
 *               description:
 *                  type: string
 *               quantity:
 *                  type: number
 *               slug:
 *                  type: string
 *               sku:
 *                  type: string
 *               brand:
 *                  type: number
 *               category:
 *                  type: number
 *               variation:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *               relatedProducts:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *               isEMIAvailable:
 *                  type: boolean
 *               gallary:
 *                  type: array
 *                  items:
 *                     $ref: undefined
 *               image:
 *                  type: string
 *               height:
 *                  type: number
 *               width:
 *                  type: number
 *               length:
 *                  type: number
 *               unit:
 *                  type: string
 *               weigth:
 *                  type: number
 *               weight_unit:
 *                  type: string
 *               isPublished:
 *                  type: boolean
 *       example:
 *               name: sub
 *               price: 123
 *               salePrice: 123
 *               description: tabesco
 *               quantity: 21
 *               slug: acer
 *               sku: aufero
 *               brand: 1
 *               category: [2]
 *               variation: []
 *               relatedProducts: []
 *               isEMIAvailable: false
 *               gallary: []
 *               image: terminatio
 *               height: 12
 *               width: 12
 *               length: 12
 *               unit: inch
 *               weigth: 12
 *               weight_unit: tabella
 *               isPublished: false
 */
/**
 * @swagger
 * tags:
 *   name: Product
 *   description: Product management and retrieval
 */
/**
 * @swagger
 * /product:
 *   post:
 *     summary: Create a product
 *     description: Only admins can create other users.
 *     tags: [Product]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Product'
 *       "400":
 *         $ref: '#/components/responses/DuplicateEmail'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all product
 *     description: Only admins can retrieve all product.
 *     tags: [Product]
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
 *       - in: query
 *         name: category
 *         schema:
 *           type: array
 *           items:
 *             type: integer
 *         description: category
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
 *                     $ref: '#/components/schemas/Product'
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
 * /product/{id}:
 *   get:
 *     summary: Get a product
 *     description: product.
 *     tags: [Product]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Product id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Product'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a product
 *     description: product.
 *     tags: [Product]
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
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Product'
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
 *     summary: Delete a product
 *     description: product.
 *     tags: [Product]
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
//# sourceMappingURL=product.route.js.map