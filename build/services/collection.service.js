"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const db_1 = require("../db");
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
/**
 * Query for collection
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCollections = async (filter, options) => {
    const collectionRepository = db_1.AppDataSource.getRepository(entity_1.Collection);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [collections, total] = await collectionRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
        relations: ['products'],
        // select: {
        //   products: {
        //     id: true,
        //     name: true,
        //     slug: true,
        //     price: true,
        //     image: true,
        //     category: true,
        //     brand: true,
        //     salePrice: true,
        //   },
        // },
    });
    return {
        results: collections,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Collection
 * @param {Object} collectionBody
 * @returns {Promise<Collection>}
 */
const createCollection = async (collectionBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Collection);
    const collection = new entity_1.Collection();
    Object.assign(collection, collectionBody);
    await userRepository.save(collection);
    return collection;
};
/**
 * Get Collection by id
 * @param {ObjectId} id
 * @returns {Promise<Collection>}
 */
const getCollectionById = async (id) => {
    const collectionRepository = db_1.AppDataSource.getRepository(entity_1.Collection);
    const collection = await collectionRepository.findOne({
        where: { id },
        relations: ['products'],
        // select: {
        //   products: {
        //     id: true,
        //     name: true,
        //     slug: true,
        //     price: true,
        //     image: true,
        //     category: true,
        //     brand: true,
        //     salePrice: true,
        //   },
        // },
    });
    return collection;
};
/**
 * Update Collection by id
 * @param {ObjectId} CollectionId
 * @param {Object} updateBody
 * @returns {Promise<Collection>}
 */
const updateCollectionById = async (collectionId, updateBody) => {
    const collectionRepository = db_1.AppDataSource.getRepository(entity_1.Collection);
    const collection = await collectionRepository.findOne({
        where: { id: collectionId },
    });
    if (!collection) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Collection not found!');
    }
    Object.assign(collection, updateBody);
    const savedcollection = await collectionRepository.save(collection);
    return savedcollection;
};
/**
 * Delete collection by id
 * @param {ObjectId} collectionId
 * @returns {Promise<ANM>}
 */
const deleteCollectionById = async (collectionId) => {
    const collectionRepository = db_1.AppDataSource.getRepository(entity_1.Collection);
    const collection = await collectionRepository.findOne({
        where: { id: collectionId },
    });
    if (!collection) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Collection not found');
    }
    await collectionRepository.remove(collection);
    return collection;
};
exports.default = {
    getCollections,
    createCollection,
    getCollectionById,
    updateCollectionById,
    deleteCollectionById,
};
//# sourceMappingURL=collection.service.js.map