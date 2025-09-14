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
 * Query for vendor
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getVendors = async (filter, options) => {
    const vendorRepository = db_1.AppDataSource.getRepository(entity_1.Vendor);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
    }
    const [vendors, total] = await vendorRepository.findAndCount({
        where: filter,
        order,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
    });
    return {
        results: vendors,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Vendor
 * @param {Object} vendorBody
 * @returns {Promise<Vendor>}
 */
const createVendor = async (vendorBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Vendor);
    const vendor = new entity_1.Vendor();
    Object.assign(vendor, vendorBody);
    await userRepository.save(vendor);
    return vendor;
};
/**
 * Get Vendor by id
 * @param {ObjectId} id
 * @returns {Promise<Vendor>}
 */
const getVendorById = async (id) => {
    const vendorRepository = db_1.AppDataSource.getRepository(entity_1.Vendor);
    const vendor = await vendorRepository.findOne({
        where: { id },
    });
    return vendor;
};
/**
 * Update Vendor by id
 * @param {ObjectId} VendorId
 * @param {Object} updateBody
 * @returns {Promise<Vendor>}
 */
const updateVendorById = async (vendorId, updateBody) => {
    const vendorRepository = db_1.AppDataSource.getRepository(entity_1.Vendor);
    const vendor = await vendorRepository.findOne({
        where: { id: vendorId },
    });
    if (!vendor) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Vendor not found!');
    }
    Object.assign(vendor, updateBody);
    const savedvendor = await vendorRepository.save(vendor);
    return savedvendor;
};
/**
 * Delete vendor by id
 * @param {ObjectId} vendorId
 * @returns {Promise<ANM>}
 */
const deleteVendorById = async (vendorId) => {
    const vendorRepository = db_1.AppDataSource.getRepository(entity_1.Vendor);
    const vendor = await vendorRepository.findOne({
        where: { id: vendorId },
    });
    if (!vendor) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Vendor not found');
    }
    await vendorRepository.remove(vendor);
    return vendor;
};
exports.default = {
    getVendors,
    createVendor,
    getVendorById,
    updateVendorById,
    deleteVendorById,
};
//# sourceMappingURL=vendor.service.js.map