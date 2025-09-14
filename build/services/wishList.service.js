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
 * Query for wishList
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getWishLists = async (filter, options) => {
    const wishListRepository = db_1.AppDataSource.getRepository(entity_1.Wishlist);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [wishLists, total] = await wishListRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
        relations: ['user', 'product'],
    });
    return {
        results: wishLists,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Wishlist
 * @param {Object} wishListBody
 * @returns {Promise<Wishlist>}
 */
const createWishList = async (wishListBody) => {
    const wishlistRepository = db_1.AppDataSource.getRepository(entity_1.Wishlist);
    const existing = await wishlistRepository.findOne({
        where: {
            user: { id: wishListBody.user },
            product: { id: wishListBody.product },
        },
        relations: ['user', 'product'],
    });
    if (existing) {
        return existing; // or throw an error like "Already in wishlist"
    }
    const wishList = new entity_1.Wishlist();
    Object.assign(wishList, wishListBody);
    await wishlistRepository.save(wishList);
    return wishList;
};
/**
 * Get Wishlist by id
 * @param {ObjectId} id
 * @returns {Promise<Wishlist>}
 */
const getWishListById = async (id) => {
    const wishListRepository = db_1.AppDataSource.getRepository(entity_1.Wishlist);
    const wishList = await wishListRepository.findOne({
        where: { id },
        relations: ['user', 'product'],
    });
    return wishList;
};
/**
 * Update Wishlist by id
 * @param {ObjectId} WishListId
 * @param {Object} updateBody
 * @returns {Promise<Wishlist>}
 */
const updateWishListById = async (wishListId, updateBody) => {
    const wishListRepository = db_1.AppDataSource.getRepository(entity_1.Wishlist);
    const wishList = await wishListRepository.findOne({
        where: { id: wishListId },
    });
    if (!wishList) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Wishlist not found!');
    }
    Object.assign(wishList, updateBody);
    const savedwishList = await wishListRepository.save(wishList);
    return savedwishList;
};
/**
 * Delete wishList by id
 * @param {ObjectId} wishListId
 * @returns {Promise<ANM>}
 */
const deleteWishListById = async (wishListId, userId) => {
    const wishListRepository = db_1.AppDataSource.getRepository(entity_1.Wishlist);
    const condition = {
        id: wishListId,
    };
    if (userId) {
        condition.user = userId;
    }
    const wishList = await wishListRepository.findOne({
        where: condition,
    });
    if (!wishList) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Wishlist not found');
    }
    await wishListRepository.remove(wishList);
    return wishList;
};
exports.default = {
    getWishLists,
    createWishList,
    getWishListById,
    updateWishListById,
    deleteWishListById,
};
//# sourceMappingURL=wishList.service.js.map