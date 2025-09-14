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
 * Query for privacyPolicy
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getPrivacyPolicys = async (filter, options) => {
    const privacyPolicyRepository = db_1.AppDataSource.getRepository(entity_1.PrivacyPolicy);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [privacyPolicys, total] = await privacyPolicyRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: privacyPolicys,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a PrivacyPolicy
 * @param {Object} privacyPolicyBody
 * @returns {Promise<PrivacyPolicy>}
 */
const createPrivacyPolicy = async (privacyPolicyBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.PrivacyPolicy);
    const privacyPolicy = new entity_1.PrivacyPolicy();
    Object.assign(privacyPolicy, privacyPolicyBody);
    await userRepository.save(privacyPolicy);
    return privacyPolicy;
};
/**
 * Get PrivacyPolicy by id
 * @param {ObjectId} id
 * @returns {Promise<PrivacyPolicy>}
 */
const getPrivacyPolicyById = async (id) => {
    const privacyPolicyRepository = db_1.AppDataSource.getRepository(entity_1.PrivacyPolicy);
    const privacyPolicy = await privacyPolicyRepository.findOne({
        where: { id },
    });
    return privacyPolicy;
};
/**
 * Update PrivacyPolicy by id
 * @param {ObjectId} PrivacyPolicyId
 * @param {Object} updateBody
 * @returns {Promise<PrivacyPolicy>}
 */
const updatePrivacyPolicyById = async (privacyPolicyId, updateBody) => {
    const privacyPolicyRepository = db_1.AppDataSource.getRepository(entity_1.PrivacyPolicy);
    const privacyPolicy = await privacyPolicyRepository.findOne({
        where: { id: privacyPolicyId },
    });
    if (!privacyPolicy) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'PrivacyPolicy not found!');
    }
    Object.assign(privacyPolicy, updateBody);
    const savedprivacyPolicy = await privacyPolicyRepository.save(privacyPolicy);
    return savedprivacyPolicy;
};
/**
 * Delete privacyPolicy by id
 * @param {ObjectId} privacyPolicyId
 * @returns {Promise<ANM>}
 */
const deletePrivacyPolicyById = async (privacyPolicyId) => {
    const privacyPolicyRepository = db_1.AppDataSource.getRepository(entity_1.PrivacyPolicy);
    const privacyPolicy = await privacyPolicyRepository.findOne({
        where: { id: privacyPolicyId },
    });
    if (!privacyPolicy) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'PrivacyPolicy not found');
    }
    await privacyPolicyRepository.remove(privacyPolicy);
    return privacyPolicy;
};
exports.default = {
    getPrivacyPolicys,
    createPrivacyPolicy,
    getPrivacyPolicyById,
    updatePrivacyPolicyById,
    deletePrivacyPolicyById,
};
//# sourceMappingURL=privacyPolicy.service.js.map