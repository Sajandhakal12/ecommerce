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
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const moment_1 = __importDefault(require("moment"));
const http_status_1 = require("http-status");
const config_1 = __importDefault(require("../config/config"));
const user_service_1 = __importDefault(require("./user.service"));
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const tokens_1 = require("../config/tokens");
const db_1 = require("../db");
/**
 * Generate token
 * @param {number} userId
 * @param {Moment} expires
 * @param {string} type
 * @param {string} [secret]
 * @returns {string}
 */
const generateToken = (userId, expires, type, secret = config_1.default.jwt.secret) => {
    const payload = {
        sub: userId,
        iat: (0, moment_1.default)().unix(),
        exp: expires.unix(),
        type,
    };
    return jsonwebtoken_1.default.sign(payload, secret);
};
/**
 * Save a token
 * @param {string} token
 * @param {number} userId
 * @param {Moment} expires
 * @param {string} type
 * @param {boolean} [blacklisted]
 * @returns {Promise<Token>}
 */
const saveToken = (token_1, userId_1, expires_1, type_1, ...args_1) => __awaiter(void 0, [token_1, userId_1, expires_1, type_1, ...args_1], void 0, function* (token, userId, expires, type, blacklisted = false) {
    const tokenRepository = db_1.AppDataSource.getRepository(entity_1.Token);
    const tokenData = new entity_1.Token();
    tokenData.user = userId;
    tokenData.token = token;
    tokenData.expires = expires.toDate();
    tokenData.type = type;
    tokenData.blacklisted = blacklisted;
    const tokenDoc = yield tokenRepository.save(tokenData);
    return tokenDoc;
});
/**
 * Verify token and return token doc (or throw an error if it is not valid)
 * @param {string} token
 * @param {string} type
 * @returns {Promise<Token>}
 */
const verifyToken = (token, type) => __awaiter(void 0, void 0, void 0, function* () {
    const payload = jsonwebtoken_1.default.verify(token, config_1.default.jwt.secret);
    const tokenRepository = db_1.AppDataSource.getRepository(entity_1.Token);
    const userId = Number(payload.sub);
    const tokenDoc = yield tokenRepository.findOne({
        where: { token, type, user: userId, blacklisted: false },
    });
    if (!tokenDoc) {
        throw new Error('Token not found');
    }
    return tokenDoc;
});
/**
 * Generate auth tokens
 * @param {User} user
 * @returns {Promise<Object>}
 */
const generateAuthTokens = (user) => __awaiter(void 0, void 0, void 0, function* () {
    const accessTokenExpires = (0, moment_1.default)().add(config_1.default.jwt.accessExpirationMinutes, 'minutes');
    const accessToken = generateToken(user.id, accessTokenExpires, tokens_1.tokenTypes.ACCESS);
    const refreshTokenExpires = (0, moment_1.default)().add(config_1.default.jwt.refreshExpirationDays, 'days');
    const refreshToken = generateToken(user.id, refreshTokenExpires, tokens_1.tokenTypes.REFRESH);
    yield saveToken(refreshToken, user.id, refreshTokenExpires, tokens_1.tokenTypes.REFRESH);
    return {
        access: {
            token: accessToken,
            expires: accessTokenExpires.toDate(),
        },
        refresh: {
            token: refreshToken,
            expires: refreshTokenExpires.toDate(),
        },
    };
});
/**
 * Generate reset password token
 * @param {string} email
 * @returns {Promise<string>}
 */
const generateResetPasswordToken = (email) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_service_1.default.getUserByEmail(email);
    if (!user) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'No users found with this email');
    }
    const expires = (0, moment_1.default)().add(config_1.default.jwt.resetPasswordExpirationMinutes, 'minutes');
    const resetPasswordToken = generateToken(user.id, expires, tokens_1.tokenTypes.RESET_PASSWORD);
    yield saveToken(resetPasswordToken, user.id, expires, tokens_1.tokenTypes.RESET_PASSWORD);
    return resetPasswordToken;
});
/**
 * Generate verify email token
 * @param {User} user
 * @returns {Promise<string>}
 */
const generateVerifyEmailToken = (user) => __awaiter(void 0, void 0, void 0, function* () {
    const expires = (0, moment_1.default)().add(config_1.default.jwt.verifyEmailExpirationMinutes, 'minutes');
    const verifyEmailToken = generateToken(user.id, expires, tokens_1.tokenTypes.VERIFY_EMAIL);
    yield saveToken(verifyEmailToken, user.id, expires, tokens_1.tokenTypes.VERIFY_EMAIL);
    return verifyEmailToken;
});
const deleteToken = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const tokenRepository = db_1.AppDataSource.getRepository(entity_1.Token);
    yield tokenRepository.delete(id);
});
exports.default = {
    generateToken,
    saveToken,
    verifyToken,
    generateAuthTokens,
    generateResetPasswordToken,
    generateVerifyEmailToken,
    deleteToken,
};
//# sourceMappingURL=token.service.js.map