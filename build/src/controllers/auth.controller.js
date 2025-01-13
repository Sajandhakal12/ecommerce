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
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const auth_service_1 = __importDefault(require("../services/auth.service"));
const user_service_1 = __importDefault(require("../services/user.service"));
const token_service_1 = __importDefault(require("../services/token.service"));
const email_service_1 = __importDefault(require("../services/email.service"));
const register = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_service_1.default.createUser(req.body);
    const tokens = yield token_service_1.default.generateAuthTokens(user);
    res.status(http_status_1.status.CREATED).send({ user, tokens });
}));
const login = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    const user = yield auth_service_1.default.loginUserWithEmailAndPassword(email, password);
    const tokens = yield token_service_1.default.generateAuthTokens(user);
    res.send({ user, tokens });
}));
const logout = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield auth_service_1.default.logout(req.body.refreshToken);
    res.status(http_status_1.status.NO_CONTENT).send();
}));
const refreshTokens = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const tokens = yield auth_service_1.default.refreshAuth(req.body.refreshToken);
    res.send(Object.assign({}, tokens));
}));
const forgotPassword = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resetPasswordToken = yield token_service_1.default.generateResetPasswordToken(req.body.email);
    yield email_service_1.default.sendResetPasswordEmail(req.body.email, resetPasswordToken);
    res.status(http_status_1.status.NO_CONTENT).send();
}));
const resetPassword = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield auth_service_1.default.resetPassword(req.query.token, req.body.password);
    res.status(http_status_1.status.NO_CONTENT).send();
}));
const sendVerificationEmail = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const verifyEmailToken = yield token_service_1.default.generateVerifyEmailToken(req.user);
    if (req.user)
        yield email_service_1.default.sendVerificationEmail(req.user.email, verifyEmailToken);
    res.status(http_status_1.status.NO_CONTENT).send();
}));
const verifyEmail = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield auth_service_1.default.verifyEmail(req.query.token);
    res.status(http_status_1.status.NO_CONTENT).send();
}));
exports.default = {
    register,
    login,
    logout,
    refreshTokens,
    forgotPassword,
    resetPassword,
    sendVerificationEmail,
    verifyEmail,
};
//# sourceMappingURL=auth.controller.js.map