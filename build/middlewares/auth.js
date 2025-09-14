"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const passport_1 = __importDefault(require("passport"));
const roles_1 = require("../config/roles");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const sendPermissionError = (reject, message = '') => {
    const [status, messageText] = message.split(':');
    reject(new ApiError_1.default(status || 403, messageText || "You don't have enough permission to perform this action"));
};
const verifyCallback = (req, resolve, reject, requiredRights) => async (err, user, info) => {
    if (err || info || !user) {
        return reject(new ApiError_1.default(http_status_1.status.UNAUTHORIZED, 'Please authenticate'));
    }
    req.user = user;
    if (requiredRights) {
        let userRights = roles_1.roleRights[user.role];
        if (!userRights) {
            return sendPermissionError(reject);
        }
        const staticPermissions = userRights.static;
        if (staticPermissions && staticPermissions.includes(requiredRights)) {
            return resolve();
        }
        const dynamicPermissions = userRights.dynamic;
        if (dynamicPermissions) {
            const permissionCondition = dynamicPermissions[requiredRights];
            if (!permissionCondition) {
                return sendPermissionError(reject);
            }
            const isPermissionAvailable = await permissionCondition(req);
            if (!isPermissionAvailable) {
                return sendPermissionError(reject);
            }
            if (typeof isPermissionAvailable === 'string') {
                return sendPermissionError(reject, isPermissionAvailable);
            }
            return resolve();
        }
        return sendPermissionError(reject);
    }
    resolve();
};
const auth = (requiredRights) => async (req, res, next) => {
    return new Promise((resolve, reject) => {
        passport_1.default.authenticate('jwt', { session: false }, verifyCallback(req, resolve, reject, requiredRights))(req, res, next);
    })
        .then(() => next())
        .catch((err) => next(err));
};
exports.default = auth;
//# sourceMappingURL=auth.js.map