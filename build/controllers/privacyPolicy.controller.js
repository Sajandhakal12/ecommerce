"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const privacyPolicy_service_1 = __importDefault(require("../services/privacyPolicy.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getPrivacyPolicys = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name', 'type']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    if (filter.type === 'published') {
        filter.isPublished = true;
    }
    else if (filter.type === 'unpublished') {
        filter.isPublished = false;
    }
    delete filter.type;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'privacyPolicy_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'privacyPolicy lists', cache: true });
        return;
    }
    else {
        const result = await privacyPolicy_service_1.default.getPrivacyPolicys(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'privacyPolicy lists' });
    }
});
const createPrivacyPolicy = (0, catchAsync_1.default)(async (req, res) => {
    const privacyPolicy = await privacyPolicy_service_1.default.createPrivacyPolicy({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('privacyPolicy_*');
    res.status(http_status_1.status.CREATED).send({ data: privacyPolicy, message: 'privacyPolicy created' });
});
const getPrivacyPolicy = (0, catchAsync_1.default)(async (req, res) => {
    const privacyPolicy = await privacyPolicy_service_1.default.getPrivacyPolicyById(parseInt(req.params.id));
    if (!privacyPolicy) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'privacyPolicy not found!');
    }
    res.send({ data: privacyPolicy, message: 'privacyPolicy detail' });
});
const updatePrivacyPolicy = (0, catchAsync_1.default)(async (req, res) => {
    const privacyPolicy = await privacyPolicy_service_1.default.updatePrivacyPolicyById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('privacyPolicy_*');
    res.send({ data: privacyPolicy, message: 'privacyPolicy updated' });
});
const deletePrivacyPolicy = (0, catchAsync_1.default)(async (req, res) => {
    await privacyPolicy_service_1.default.deletePrivacyPolicyById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('privacyPolicy_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getPrivacyPolicys,
    createPrivacyPolicy,
    getPrivacyPolicy,
    updatePrivacyPolicy,
    deletePrivacyPolicy,
};
//# sourceMappingURL=privacyPolicy.controller.js.map