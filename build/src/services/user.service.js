"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const db_1 = require("../db");
/**
 * Create a user
 * @param {Object} userBody
 * @returns {Promise<User>}
 */
const createUser = (userBody) => __awaiter(void 0, void 0, void 0, function* () {
    // if (await User.isEmailTaken(userBody.email)) {
    //   throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
    // }
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = new entity_1.User();
    Object.assign(user, userBody);
    yield userRepository.save(user);
    return user;
});
/**
 * Query for users
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const queryUsers = (filter, options) => __awaiter(void 0, void 0, void 0, function* () {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const [users, total] = yield userRepository.findAndCount({
        where: filter,
        order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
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
});
/**
 * Get user by id
 * @param {ObjectId} id
 * @returns {Promise<User>}
 */
const getUserById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = yield userRepository.findOne({
        where: { id },
    });
    return user;
});
/**
 * Get user by email
 * @param {string} email
 * @returns {Promise<User>}
 */
const getUserByEmail = (email, select) => __awaiter(void 0, void 0, void 0, function* () {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = yield userRepository.findOne({
        where: { email },
        select,
    });
    return user;
});
/**
 * Update user by id
 * @param {ObjectId} userId
 * @param {Object} updateBody
 * @returns {Promise<User>}
 */
const updateUserById = (userId, updateBody) => __awaiter(void 0, void 0, void 0, function* () {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = yield userRepository.findOne({
        where: { id: userId },
    });
    if (!user) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'User not found');
    }
    // if (updateBody.email && (await User.isEmailTaken(updateBody.email, userId))) {
    //   throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
    // }
    Object.assign(user, updateBody);
    const savedUser = yield userRepository.save(user);
    return savedUser;
});
/**
 * Delete user by id
 * @param {ObjectId} userId
 * @returns {Promise<User>}
 */
const deleteUserById = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
    const user = yield userRepository.findOne({
        where: { id: userId },
    });
    if (!user) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'User not found');
    }
    yield userRepository.remove(user);
    return user;
});
exports.default = {
    createUser,
    queryUsers,
    getUserById,
    getUserByEmail,
    updateUserById,
    deleteUserById,
};
//# sourceMappingURL=user.service.js.map