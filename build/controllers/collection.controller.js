"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const collection_service_1 = __importDefault(require("../services/collection.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getCollections = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, ['name', 'type', 'collectionType']);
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
    if (filter.collectionType) {
        filter.type = filter.collectionType;
        delete filter.collectionType;
    }
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'collection_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'collection lists', cache: true });
        return;
    }
    else {
        const result = await collection_service_1.default.getCollections(filter, options);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'collection lists' });
    }
});
const createCollection = (0, catchAsync_1.default)(async (req, res) => {
    const body = {
        ...req.body,
    };
    if (body.products?.length) {
        body.products = body.products.map((id) => ({ id }));
    }
    const collection = await collection_service_1.default.createCollection({
        ...body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('collection_*');
    res.status(http_status_1.status.CREATED).send({ data: collection, message: 'collection created' });
});
const getCollection = (0, catchAsync_1.default)(async (req, res) => {
    const collection = await collection_service_1.default.getCollectionById(parseInt(req.params.id));
    if (!collection) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'collection not found!');
    }
    res.send({ data: collection, message: 'collection detail' });
});
const updateCollection = (0, catchAsync_1.default)(async (req, res) => {
    const body = {
        ...req.body,
    };
    if (body.products?.length) {
        body.products = body.products.map((id) => ({ id }));
    }
    const collection = await collection_service_1.default.updateCollectionById(parseInt(req.params.id), {
        ...body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('collection_*');
    res.send({ data: collection, message: 'collection updated' });
});
const deleteCollection = (0, catchAsync_1.default)(async (req, res) => {
    await collection_service_1.default.deleteCollectionById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('collection_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
exports.default = {
    getCollections,
    createCollection,
    getCollection,
    updateCollection,
    deleteCollection,
};
//# sourceMappingURL=collection.controller.js.map