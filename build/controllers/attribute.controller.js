"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const attribute_service_1 = __importDefault(require("../services/attribute.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getAttributes = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name', 'type', 'isFilterable']);
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
    }
    else
        delete filter.name;
    if (filter.type === 'published') {
        filter.isPublished = true;
    }
    else if (filter.type === 'unpublished') {
        filter.isPublished = false;
    }
    delete filter.type;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'attribute_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'attribute lists', cache: true });
        return;
    }
    else {
        const result = await attribute_service_1.default.getAttributes(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'attribute lists' });
    }
});
const createAttribute = (0, catchAsync_1.default)(async (req, res) => {
    const attribute = await attribute_service_1.default.createAttribute({
        ...req.body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('attribute_*');
    res.status(http_status_1.status.CREATED).send({ data: attribute, message: 'attribute created' });
});
const getAttribute = (0, catchAsync_1.default)(async (req, res) => {
    const attribute = await attribute_service_1.default.getAttributeById(parseInt(req.params.id));
    if (!attribute) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'attribute not found!');
    }
    res.send({ data: attribute, message: 'attribute detail' });
});
const updateAttribute = (0, catchAsync_1.default)(async (req, res) => {
    const attribute = await attribute_service_1.default.updateAttributeById(parseInt(req.params.id), {
        ...req.body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('attribute_*');
    res.send({ data: attribute, message: 'attribute updated' });
});
const deleteAttribute = (0, catchAsync_1.default)(async (req, res) => {
    await attribute_service_1.default.deleteAttributeById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('attribute_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getAttributes,
    createAttribute,
    getAttribute,
    updateAttribute,
    deleteAttribute,
};
//# sourceMappingURL=attribute.controller.js.map