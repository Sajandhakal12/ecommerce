"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const pick_1 = __importDefault(require("../utils/pick"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const user_service_1 = __importDefault(require("../services/user.service"));
const createUser = (0, catchAsync_1.default)(async (req, res) => {
    const user = await user_service_1.default.createUser(req.body);
    res.status(http_status_1.status.CREATED).send(user);
});
const getUsers = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name', 'role']);
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const result = await user_service_1.default.queryUsers(filter, options);
    res.send(result);
});
const getUser = (0, catchAsync_1.default)(async (req, res) => {
    const user = await user_service_1.default.getUserById(parseInt(req.params.userId));
    if (!user) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'User not found');
    }
    res.send(user);
});
const getMe = (0, catchAsync_1.default)(async (req, res) => {
    res.send(req.user);
});
const updateUser = (0, catchAsync_1.default)(async (req, res) => {
    const user = await user_service_1.default.updateUserById(parseInt(req.params.userId), req.body);
    res.send(user);
});
const updateMe = (0, catchAsync_1.default)(async (req, res) => {
    const user = await user_service_1.default.updateUserById(req.user.id, req.body);
    res.send(user);
});
const deleteUser = (0, catchAsync_1.default)(async (req, res) => {
    await user_service_1.default.deleteUserById(parseInt(req.params.userId));
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    createUser,
    getUsers,
    getUser,
    updateUser,
    deleteUser,
    getMe,
    updateMe,
};
//# sourceMappingURL=user.controller.js.map