"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const area_service_1 = __importDefault(require("../services/area.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const pick_1 = __importDefault(require("../utils/pick"));
const redis_client_1 = __importDefault(require("../redis-client"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const getAreas = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    else
        delete filter.name;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'area_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'area lists', cache: true });
        return;
    }
    else {
        const result = await area_service_1.default.getAreas(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'area lists' });
    }
});
const createArea = (0, catchAsync_1.default)(async (req, res) => {
    const body = req.body;
    if (body.city) {
        body.city = { id: body.city };
    }
    const area = await area_service_1.default.createArea({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('area_*');
    res.status(http_status_1.status.CREATED).send({ data: area, message: 'area created' });
});
const getArea = (0, catchAsync_1.default)(async (req, res) => {
    const area = await area_service_1.default.getAreaById(parseInt(req.params.id));
    if (!area) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'area not found!');
    }
    res.send({ data: area, message: 'area detail' });
});
const updateArea = (0, catchAsync_1.default)(async (req, res) => {
    const area = await area_service_1.default.updateAreaById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('area_*');
    res.send({ data: area, message: 'area updated' });
});
const deleteArea = (0, catchAsync_1.default)(async (req, res) => {
    await area_service_1.default.deleteAreaById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('area_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getAreas,
    createArea,
    getArea,
    updateArea,
    deleteArea,
};
//# sourceMappingURL=area.controller.js.map