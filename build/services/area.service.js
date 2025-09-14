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
 * Query for area
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getAreas = async (filter, options) => {
    const areaRepository = db_1.AppDataSource.getRepository(entity_1.Area);
    const [areas, total] = await areaRepository.findAndCount({
        where: filter,
        order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
        relations: ['city'],
    });
    return {
        results: areas,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a Area
 * @param {Object} areaBody
 * @returns {Promise<Area>}
 */
const createArea = async (areaBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Area);
    const area = new entity_1.Area();
    Object.assign(area, areaBody);
    await userRepository.save(area);
    return area;
};
/**
 * Get Area by id
 * @param {ObjectId} id
 * @returns {Promise<Area>}
 */
const getAreaById = async (id) => {
    const areaRepository = db_1.AppDataSource.getRepository(entity_1.Area);
    const area = await areaRepository.findOne({
        where: { id },
        relations: ['city'],
    });
    return area;
};
/**
 * Update Area by id
 * @param {ObjectId} AreaId
 * @param {Object} updateBody
 * @returns {Promise<Area>}
 */
const updateAreaById = async (areaId, updateBody) => {
    const areaRepository = db_1.AppDataSource.getRepository(entity_1.Area);
    const area = await areaRepository.findOne({
        where: { id: areaId },
    });
    if (!area) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Area not found!');
    }
    Object.assign(area, updateBody);
    const savedarea = await areaRepository.save(area);
    return savedarea;
};
/**
 * Delete area by id
 * @param {ObjectId} areaId
 * @returns {Promise<ANM>}
 */
const deleteAreaById = async (areaId) => {
    const areaRepository = db_1.AppDataSource.getRepository(entity_1.Area);
    const area = await areaRepository.findOne({
        where: { id: areaId },
    });
    if (!area) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Area not found');
    }
    await areaRepository.remove(area);
    return area;
};
exports.default = {
    getAreas,
    createArea,
    getAreaById,
    updateAreaById,
    deleteAreaById,
};
//# sourceMappingURL=area.service.js.map