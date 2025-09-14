"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const city_service_1 = __importDefault(require("../services/city.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const pick_1 = __importDefault(require("../utils/pick"));
const redis_client_1 = __importDefault(require("../redis-client"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const getCitys = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    else
        delete filter.name;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'city_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'city lists', cache: true });
        return;
    }
    else {
        const result = await city_service_1.default.getCitys(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'city lists' });
    }
});
const createCity = (0, catchAsync_1.default)(async (req, res) => {
    const city = await city_service_1.default.createCity({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('city_*');
    res.status(http_status_1.status.CREATED).send({ data: city, message: 'city created' });
});
const getCity = (0, catchAsync_1.default)(async (req, res) => {
    const city = await city_service_1.default.getCityById(parseInt(req.params.id));
    if (!city) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'city not found!');
    }
    res.send({ data: city, message: 'city detail' });
});
const updateCity = (0, catchAsync_1.default)(async (req, res) => {
    const city = await city_service_1.default.updateCityById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('city_*');
    res.send({ data: city, message: 'city updated' });
});
const deleteCity = (0, catchAsync_1.default)(async (req, res) => {
    await city_service_1.default.deleteCityById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('city_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getCitys,
    createCity,
    getCity,
    updateCity,
    deleteCity,
};
//# sourceMappingURL=city.controller.js.map