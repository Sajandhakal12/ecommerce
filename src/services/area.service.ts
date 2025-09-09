import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Area } from '../entity';
import ApiError from '../utils/ApiError';

/**
 * Query for area
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getAreas = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const areaRepository = AppDataSource.getRepository(Area);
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
const createArea = async (areaBody: any): Promise<any> => {
  const userRepository = AppDataSource.getRepository(Area);
  const area = new Area();
  Object.assign(area, areaBody);
  await userRepository.save(area);
  return area;
};

/**
 * Get Area by id
 * @param {ObjectId} id
 * @returns {Promise<Area>}
 */
const getAreaById = async (id: number): Promise<Area> => {
  const areaRepository = AppDataSource.getRepository(Area);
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
const updateAreaById = async (areaId: number, updateBody: any): Promise<any> => {
  const areaRepository = AppDataSource.getRepository(Area);
  const area = await areaRepository.findOne({
    where: { id: areaId },
  });
  if (!area) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Area not found!');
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
const deleteAreaById = async (areaId: number) => {
  const areaRepository = AppDataSource.getRepository(Area);
  const area = await areaRepository.findOne({
    where: { id: areaId },
  });
  if (!area) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Area not found');
  }
  await areaRepository.remove(area);
  return area;
};

export default {
  getAreas,
  createArea,
  getAreaById,
  updateAreaById,
  deleteAreaById,
};
