"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const vendor_service_1 = __importDefault(require("../services/vendor.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getVendors = (0, catchAsync_1.default)(async (req, res) => {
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
    const cacheKey = 'vendor_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'vendor lists', cache: true });
        return;
    }
    else {
        const result = await vendor_service_1.default.getVendors(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'vendor lists' });
    }
});
const createVendor = (0, catchAsync_1.default)(async (req, res) => {
    const vendor = await vendor_service_1.default.createVendor({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('vendor_*');
    res.status(http_status_1.status.CREATED).send({ data: vendor, message: 'vendor created' });
});
const getVendor = (0, catchAsync_1.default)(async (req, res) => {
    const vendor = await vendor_service_1.default.getVendorById(parseInt(req.params.id));
    if (!vendor) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'vendor not found!');
    }
    res.send({ data: vendor, message: 'vendor detail' });
});
const updateVendor = (0, catchAsync_1.default)(async (req, res) => {
    const vendor = await vendor_service_1.default.updateVendorById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('vendor_*');
    res.send({ data: vendor, message: 'vendor updated' });
});
const deleteVendor = (0, catchAsync_1.default)(async (req, res) => {
    await vendor_service_1.default.deleteVendorById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('vendor_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getVendors,
    createVendor,
    getVendor,
    updateVendor,
    deleteVendor,
};
//# sourceMappingURL=vendor.controller.js.map