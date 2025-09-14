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
 * Create a user
 * @param {Object} userBody
 * @returns {Promise<User>}
 */
const createUser = async (userBody) => {
    if (userBody.email && (await getUserByEmail(userBody.email))) {
        throw new ApiError_1.default(http_status_1.status.BAD_REQUEST, 'Email already taken');
    }
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = new entity_1.User();
    Object.assign(user, userBody);
    await userRepository.save(user);
    return user;
};
/**
 * Query for users
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const queryUsers = async (filter, options) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [users, total] = await userRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: users,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Get user by id
 * @param {ObjectId} id
 * @returns {Promise<User>}
 */
const getUserById = async (id) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = await userRepository.findOne({
        where: { id },
    });
    return user;
};
/**
 * Get user by email
 * @param {string} email
 * @returns {Promise<User>}
 */
const getUserByEmail = async (email, select) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = await userRepository.findOne({
        where: { email },
        select,
    });
    return user;
};
/**
 * Update user by id
 * @param {ObjectId} userId
 * @param {Object} updateBody
 * @returns {Promise<User>}
 */
const updateUserById = async (userId, updateBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = await userRepository.findOne({
        where: { id: userId },
    });
    if (!user) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'User not found');
    }
    // if (updateBody.email && (await User.isEmailTaken(updateBody.email, userId))) {
    //   throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
    // }
    Object.assign(user, updateBody);
    const savedUser = await userRepository.save(user);
    return savedUser;
};
/**
 * Delete user by id
 * @param {ObjectId} userId
 * @returns {Promise<User>}
 */
const deleteUserById = async (userId) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = await userRepository.findOne({
        where: { id: userId },
    });
    if (!user) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'User not found');
    }
    await userRepository.remove(user);
    return user;
};
exports.default = {
    createUser,
    queryUsers,
    getUserById,
    getUserByEmail,
    updateUserById,
    deleteUserById,
};
//# sourceMappingURL=user.service.js.map