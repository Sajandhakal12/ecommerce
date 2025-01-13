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
const token_service_1 = __importDefault(require("./token.service"));
const user_service_1 = __importDefault(require("./user.service"));
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const tokens_1 = require("../config/tokens");
const db_1 = require("../db");
/**
 * Login with username and password
 * @param {string} email
 * @param {string} password
 * @returns {Promise<User>}
 */
const loginUserWithEmailAndPassword = (email, password) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_service_1.default.getUserByEmail(email, ['password', 'id', 'name', 'role', 'email']);
    if (!user || !(yield user.checkPassword(password))) {
        throw new ApiError_1.default(http_status_1.status.UNAUTHORIZED, 'Incorrect email or password');
    }
    delete user.password;
    delete user.tempPassword;
    return user;
});
/**
 * Logout
 * @param {string} refreshToken
 * @returns {Promise}
 */
const logout = (refreshToken) => __awaiter(void 0, void 0, void 0, function* () {
    const tokenRepository = db_1.AppDataSource.getRepository(entity_1.Token);
    const refreshTokenDoc = yield tokenRepository.findOne({
        where: { token: refreshToken, type: tokens_1.tokenTypes.REFRESH, blacklisted: false },
    });
    if (!refreshTokenDoc) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Not found');
    }
    yield tokenRepository.delete(refreshTokenDoc.id);
});
/**
 * Refresh auth tokens
 * @param {string} refreshToken
 * @returns {Promise<Object>}
 */
const refreshAuth = (refreshToken) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const refreshTokenDoc = yield token_service_1.default.verifyToken(refreshToken, tokens_1.tokenTypes.REFRESH);
        const user = yield user_service_1.default.getUserById(refreshTokenDoc.user);
        if (!user) {
            throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Not found');
        }
        yield token_service_1.default.deleteToken(refreshTokenDoc.id);
        return token_service_1.default.generateAuthTokens(user);
    }
    catch (error) {
        throw new ApiError_1.default(http_status_1.status.UNAUTHORIZED, 'Please authenticate');
    }
});
/**
 * Reset password
 * @param {string} resetPasswordToken
 * @param {string} newPassword
 * @returns {Promise}
 */
const resetPassword = (resetPasswordToken, newPassword) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const resetPasswordTokenDoc = yield token_service_1.default.verifyToken(resetPasswordToken, tokens_1.tokenTypes.RESET_PASSWORD);
        const user = yield user_service_1.default.getUserById(resetPasswordTokenDoc.user);
        if (!user) {
            throw new Error();
        }
        yield user_service_1.default.updateUserById(user.id, {
            password: newPassword,
        });
        const tokenRepository = db_1.AppDataSource.getRepository(entity_1.Token);
        yield tokenRepository.delete({ user: user.id, type: tokens_1.tokenTypes.RESET_PASSWORD });
    }
    catch (error) {
        throw new ApiError_1.default(http_status_1.status.UNAUTHORIZED, 'Password reset failed');
    }
});
/**
 * Verify email
 * @param {string} verifyEmailToken
 * @returns {Promise}
 */
const verifyEmail = (verifyEmailToken) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const verifyEmailTokenDoc = yield token_service_1.default.verifyToken(verifyEmailToken, tokens_1.tokenTypes.VERIFY_EMAIL);
        const user = yield user_service_1.default.getUserById(verifyEmailTokenDoc.user);
        if (!user) {
            throw new Error();
        }
        const tokenRepository = db_1.AppDataSource.getRepository(entity_1.Token);
        yield tokenRepository.delete({ user: user.id, type: tokens_1.tokenTypes.VERIFY_EMAIL });
        yield user_service_1.default.updateUserById(user.id, { isEmailVerified: true });
    }
    catch (error) {
        throw new ApiError_1.default(http_status_1.status.UNAUTHORIZED, 'Email verification failed');
    }
});
exports.default = {
    loginUserWithEmailAndPassword,
    logout,
    refreshAuth,
    resetPassword,
    verifyEmail,
};
//# sourceMappingURL=auth.service.js.map