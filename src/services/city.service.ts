import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { City } from '../entity';
import ApiError from '../utils/ApiError';

/**
 * Query for city
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCitys = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const cityRepository = AppDataSource.getRepository(City);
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
const createCity = async (cityBody: any): Promise<any> => {
  const userRepository = AppDataSource.getRepository(City);
  const city = new City();
  Object.assign(city, cityBody);
  await userRepository.save(city);
  return city;
};

/**
 * Get City by id
 * @param {ObjectId} id
 * @returns {Promise<City>}
 */
const getCityById = async (id: number): Promise<City> => {
  const cityRepository = AppDataSource.getRepository(City);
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
const updateCityById = async (cityId: number, updateBody: any): Promise<any> => {
  const cityRepository = AppDataSource.getRepository(City);
  const city = await cityRepository.findOne({
    where: { id: cityId },
  });
  if (!city) {
    throw new ApiError(httpStatus.NOT_FOUND, 'City not found!');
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
const deleteCityById = async (cityId: number) => {
  const cityRepository = AppDataSource.getRepository(City);
  const city = await cityRepository.findOne({
    where: { id: cityId },
  });
  if (!city) {
    throw new ApiError(httpStatus.NOT_FOUND, 'City not found');
  }
  await cityRepository.remove(city);
  return city;
};

export default {
  getCitys,
  createCity,
  getCityById,
  updateCityById,
  deleteCityById,
};
