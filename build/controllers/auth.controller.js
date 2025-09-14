"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const config_1 = __importDefault(require("../config/config"));
const auth_service_1 = __importDefault(require("../services/auth.service"));
const email_service_1 = __importDefault(require("../services/email.service"));
const token_service_1 = __importDefault(require("../services/token.service"));
const user_service_1 = __importDefault(require("../services/user.service"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const register = (0, catchAsync_1.default)(async (req, res) => {
    const user = await user_service_1.default.createUser(req.body);
    const tokens = await token_service_1.default.generateAuthTokens(user);
    res.status(http_status_1.status.CREATED).send({ user, tokens });
});
const login = (0, catchAsync_1.default)(async (req, res) => {
    const { email, password } = req.body;
    const user = await auth_service_1.default.loginUserWithEmailAndPassword(email, password);
    const tokens = await token_service_1.default.generateAuthTokens(user);
    res.send({ user, tokens });
});
const logout = (0, catchAsync_1.default)(async (req, res) => {
    await auth_service_1.default.logout(req.body.refreshToken);
    res.status(http_status_1.status.NO_CONTENT).send();
});
const refreshTokens = (0, catchAsync_1.default)(async (req, res) => {
    const tokens = await auth_service_1.default.refreshAuth(req.body.refreshToken);
    res.send({ ...tokens });
});
const forgotPassword = (0, catchAsync_1.default)(async (req, res) => {
    const { resetPasswordToken, user } = await token_service_1.default.generateResetPasswordToken(req.body.email);
    await new email_service_1.default(req.body.email).prepareSend('forget-password', 'Forget Password', {
        appName: config_1.default.appName,
        resetLink: `${config_1.default.weblink}/reset-password/${resetPasswordToken}`,
        userName: user.name,
        userEmail: req.body.email,
    });
    res.status(http_status_1.status.NO_CONTENT).send();
});
const resetPassword = (0, catchAsync_1.default)(async (req, res) => {
    await auth_service_1.default.resetPassword(req.query.token, req.body.password);
    res.status(http_status_1.status.NO_CONTENT).send();
});
const sendVerificationEmail = (0, catchAsync_1.default)(async (req, res) => {
    const verifyEmailToken = await token_service_1.default.generateVerifyEmailToken(req.user);
    if (req.user)
        await new email_service_1.default(req.user.email).prepareSend('verify-email', 'Verify Email', {
            appName: config_1.default.appName,
            verificationEmailUrl: `${config_1.default.weblink}/verify-email/${verifyEmailToken}`,
            userEmail: req.user.email,
        });
    res.status(http_status_1.status.NO_CONTENT).send();
});
const verifyEmail = (0, catchAsync_1.default)(async (req, res) => {
    await auth_service_1.default.verifyEmail(req.query.token);
    res.status(http_status_1.status.NO_CONTENT).send();
});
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