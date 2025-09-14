"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const db_1 = require("../db");
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
/**
 * Query for cart
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCarts = async (filter, options) => {
    const cartRepository = db_1.AppDataSource.getRepository(entity_1.Cart);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [carts, total] = await cartRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
        relations: ['items.product'],
    });
    return {
        results: carts,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Cart
 * @param {Object} cartBody
 * @returns {Promise<Cart>}
 */
const createCart = async (cartBody) => {
    const cartRepository = db_1.AppDataSource.getRepository(entity_1.Cart);
    const cartItemRepository = db_1.AppDataSource.getRepository(entity_1.CartItem);
    const productRepository = db_1.AppDataSource.getRepository(entity_1.Product);
    // Fetch the product
    const product = await productRepository.findOne({ where: { id: cartBody.product } });
    if (!product)
        throw new Error('Product not found');
    // Find or create a cart for the user
    let cart = await cartRepository.findOne({ where: { user: cartBody.user }, relations: ['items', 'items.product'] });
    if (!cart) {
        cart = new entity_1.Cart();
        cart.user = cartBody.user;
        cart.items = [];
        cart.totalPrice = 0;
    }
    let cartItemIndex = cart.items.findIndex((item) => item.product.id === product.id);
    if (cartItemIndex !== -1) {
        // If quantity is 0, remove the item
        if (cartBody.quantity === 0) {
            await cartItemRepository.delete(cart.items[cartItemIndex].id);
            cart.items.splice(cartItemIndex, 1);
        }
        else {
            // Update quantity and total
            cart.items[cartItemIndex].quantity = cartBody.quantity;
            cart.items[cartItemIndex].total = cart.items[cartItemIndex].quantity * cart.items[cartItemIndex].price;
        }
    }
    else {
        // Create a new cart item
        const cartItem = new entity_1.CartItem();
        cartItem.cart = cart.id;
        cartItem.product = product;
        cartItem.quantity = cartBody.quantity;
        cartItem.price = product.salePrice || 0;
        cartItem.total = cartItem.quantity * cartItem.price;
        cartItem.variation = cartBody.variation;
        cart.items.push(cartItem);
    }
    // Recalculate the total price of the cart
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (+item.total || 0), 0);
    // Save the cart and items
    const savedCart = await cartRepository.save(cart);
    return savedCart;
};
/**
 * Get Cart by id
 * @param {ObjectId} id
 * @returns {Promise<Cart>}
 */
const getCartById = async (id) => {
    const cartRepository = db_1.AppDataSource.getRepository(entity_1.Cart);
    const cart = await cartRepository.findOne({
        where: { id },
        relations: ['items'],
    });
    return cart;
};
/**
 * Update Cart by id
 * @param {ObjectId} CartId
 * @param {Object} updateBody
 * @returns {Promise<Cart>}
 */
const updateCartById = async (cartId, updateBody) => {
    const cartRepository = db_1.AppDataSource.getRepository(entity_1.Cart);
    const cart = await cartRepository.findOne({
        where: { id: cartId },
        relations: ['items'],
    });
    if (!cart) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Cart not found!');
    }
    Object.assign(cart, updateBody);
    const savedcart = await cartRepository.save(cart);
    return savedcart;
};
/**
 * Delete cart by id
 * @param {ObjectId} cartId
 * @returns {Promise<ANM>}
 */
const deleteCartById = async (cartId) => {
    const cartItemRepository = db_1.AppDataSource.getRepository(entity_1.CartItem);
    const cart = await cartItemRepository.findOne({
        where: { id: cartId },
    });
    if (!cart) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Cart Item not found');
    }
    await cartItemRepository.remove(cart);
    return cart;
};
exports.default = {
    getCarts,
    createCart,
    getCartById,
    updateCartById,
    deleteCartById,
};
//# sourceMappingURL=cart.service.js.map