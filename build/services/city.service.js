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
 * Query for city
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCitys = async (filter, options) => {
    const cityRepository = db_1.AppDataSource.getRepository(entity_1.City);
    const [citys, total] = await cityRepository.findAndCount({
        where: filter,
        order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
        take: options.limit,
        skip: (options.page - 1) * options.limit,
        relations: ['areas'],
    });
    return {
        results: citys,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(total / options.limit),
        totalResults: total,
    };
};
/**
 * Create a City
 * @param {Object} cityBody
 * @returns {Promise<City>}
 */
const createCity = async (cityBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.City);
    const city = new entity_1.City();
    Object.assign(city, cityBody);
    await userRepository.save(city);
    return city;
};
/**
 * Get City by id
 * @param {ObjectId} id
 * @returns {Promise<City>}
 */
const getCityById = async (id) => {
    const cityRepository = db_1.AppDataSource.getRepository(entity_1.City);
    const city = await cityRepository.findOne({
        where: { id },
    });
    return city;
};
/**
 * Update City by id
 * @param {ObjectId} CityId
 * @param {Object} updateBody
 * @returns {Promise<City>}
 */
const updateCityById = async (cityId, updateBody) => {
    const cityRepository = db_1.AppDataSource.getRepository(entity_1.City);
    const city = await cityRepository.findOne({
        where: { id: cityId },
    });
    if (!city) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'City not found!');
    }
    Object.assign(city, updateBody);
    const savedcity = await cityRepository.save(city);
    return savedcity;
};
/**
 * Delete city by id
 * @param {ObjectId} cityId
 * @returns {Promise<ANM>}
 */
const deleteCityById = async (cityId) => {
    const cityRepository = db_1.AppDataSource.getRepository(entity_1.City);
    const city = await cityRepository.findOne({
        where: { id: cityId },
    });
    if (!city) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'City not found');
    }
    await cityRepository.remove(city);
    return city;
};
exports.default = {
    getCitys,
    createCity,
    getCityById,
    updateCityById,
    deleteCityById,
};
//# sourceMappingURL=city.service.js.map