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
 * Query for attribute
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getAttributes = async (filter, options) => {
    const attributeRepository = db_1.AppDataSource.getRepository(entity_1.Attribute);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [attributes, total] = await attributeRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: attributes,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Attribute
 * @param {Object} attributeBody
 * @returns {Promise<Attribute>}
 */
const createAttribute = async (attributeBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Attribute);
    const attribute = new entity_1.Attribute();
    Object.assign(attribute, attributeBody);
    await userRepository.save(attribute);
    return attribute;
};
/**
 * Get Attribute by id
 * @param {ObjectId} id
 * @returns {Promise<Attribute>}
 */
const getAttributeById = async (id) => {
    const attributeRepository = db_1.AppDataSource.getRepository(entity_1.Attribute);
    const attribute = await attributeRepository.findOne({
        where: { id },
    });
    return attribute;
};
/**
 * Update Attribute by id
 * @param {ObjectId} AttributeId
 * @param {Object} updateBody
 * @returns {Promise<Attribute>}
 */
const updateAttributeById = async (attributeId, updateBody) => {
    const attributeRepository = db_1.AppDataSource.getRepository(entity_1.Attribute);
    const attribute = await attributeRepository.findOne({
        where: { id: attributeId },
    });
    if (!attribute) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Attribute not found!');
    }
    Object.assign(attribute, updateBody);
    const savedattribute = await attributeRepository.save(attribute);
    return savedattribute;
};
/**
 * Delete attribute by id
 * @param {ObjectId} attributeId
 * @returns {Promise<ANM>}
 */
const deleteAttributeById = async (attributeId) => {
    const attributeRepository = db_1.AppDataSource.getRepository(entity_1.Attribute);
    const attribute = await attributeRepository.findOne({
        where: { id: attributeId },
    });
    if (!attribute) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Attribute not found');
    }
    await attributeRepository.remove(attribute);
    return attribute;
};
exports.default = {
    getAttributes,
    createAttribute,
    getAttributeById,
    updateAttributeById,
    deleteAttributeById,
};
//# sourceMappingURL=attribute.service.js.map