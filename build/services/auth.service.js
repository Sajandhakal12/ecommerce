"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const tokens_1 = require("../config/tokens");
const db_1 = require("../db");
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const token_service_1 = __importDefault(require("./token.service"));
const user_service_1 = __importDefault(require("./user.service"));
/**
 * Login with username and password
 * @param {string} email
 * @param {string} password
 * @returns {Promise<User>}
 */
const loginUserWithEmailAndPassword = async (email, password) => {
    const user = await user_service_1.default.getUserByEmail(email, ['password', 'id', 'name', 'role', 'email', 'isEmailVerified']);
    if (!user || !(await user.checkPassword(password))) {
        throw new ApiError_1.default(http_status_1.status.UNAUTHORIZED, 'Incorrect email or password');
    }
    delete user.password;
    delete user.tempPassword;
    return user;
};
/**
 * Logout
 * @param {string} refreshToken
 * @returns {Promise}
 */
const logout = async (refreshToken) => {
    const tokenRepository = db_1.AppDataSource.getRepository(entity_1.Token);
    const refreshTokenDoc = await tokenRepository.findOne({
        where: { token: refreshToken, type: tokens_1.tokenTypes.REFRESH, blacklisted: false },
    });
    if (!refreshTokenDoc) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Not found');
    }
    await tokenRepository.delete(refreshTokenDoc.id);
};
/**
 * Refresh auth tokens
 * @param {string} refreshToken
 * @returns {Promise<Object>}
 */
const refreshAuth = async (refreshToken) => {
    try {
        const refreshTokenDoc = await token_service_1.default.verifyToken(refreshToken, tokens_1.tokenTypes.REFRESH);
        const user = await user_service_1.default.getUserById(refreshTokenDoc.user);
        if (!user) {
            throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Not found');
        }
        await token_service_1.default.deleteToken(refreshTokenDoc.id);
        return token_service_1.default.generateAuthTokens(user);
    }
    catch (error) {
        throw new ApiError_1.default(http_status_1.status.UNAUTHORIZED, 'Please authenticate');
    }
};
/**
 * Reset password
 * @param {string} resetPasswordToken
 * @param {string} newPassword
 * @returns {Promise}
 */
const resetPassword = async (resetPasswordToken, newPassword) => {
    try {
        const resetPasswordTokenDoc = await token_service_1.default.verifyToken(resetPasswordToken, tokens_1.tokenTypes.RESET_PASSWORD);
        const user = await user_service_1.default.getUserById(resetPasswordTokenDoc.user);
        if (!user) {
            throw new Error();
        }
        await user_service_1.default.updateUserById(user.id, {
            password: newPassword,
        });
        const tokenRepository = db_1.AppDataSource.getRepository(entity_1.Token);
        await tokenRepository.delete({ user: user.id, type: tokens_1.tokenTypes.RESET_PASSWORD });
    }
    catch (error) {
        throw new ApiError_1.default(http_status_1.status.UNAUTHORIZED, 'Password reset failed');
    }
};
/**
 * Verify email
 * @param {string} verifyEmailToken
 * @returns {Promise}
 */
const verifyEmail = async (verifyEmailToken) => {
    try {
        const verifyEmailTokenDoc = await token_service_1.default.verifyToken(verifyEmailToken, tokens_1.tokenTypes.VERIFY_EMAIL);
        const user = await user_service_1.default.getUserById(verifyEmailTokenDoc.user);
        if (!user) {
            throw new Error();
        }
        const tokenRepository = db_1.AppDataSource.getRepository(entity_1.Token);
        await tokenRepository.delete({ user: user.id, type: tokens_1.tokenTypes.VERIFY_EMAIL });
        await user_service_1.default.updateUserById(user.id, { isEmailVerified: true });
    }
    catch (error) {
        throw new ApiError_1.default(http_status_1.status.UNAUTHORIZED, 'Email verification failed');
    }
};
exports.default = {
    loginUserWithEmailAndPassword,
    logout,
    refreshAuth,
    resetPassword,
    verifyEmail,
};
//# sourceMappingURL=auth.service.js.map