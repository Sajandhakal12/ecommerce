import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Attribute } from '../entity';
import { IAttribute, IAttributeUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for attribute
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getAttributes = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const attributeRepository = AppDataSource.getRepository(Attribute);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [attributes, total] = await attributeRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
    relations: ['categories'],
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
const createAttribute = async (attributeBody: IAttribute): Promise<IAttribute> => {
  const userRepository = AppDataSource.getRepository(Attribute);
  const attribute = new Attribute();
  Object.assign(attribute, attributeBody);
  await userRepository.save(attribute);
  return attribute;
};

/**
 * Get Attribute by id
 * @param {ObjectId} id
 * @returns {Promise<Attribute>}
 */
const getAttributeById = async (id: number): Promise<Attribute> => {
  const attributeRepository = AppDataSource.getRepository(Attribute);
  const attribute = await attributeRepository.findOne({
    where: { id },
    relations: ['categories'],
  });
  return attribute;
};

/**
 * Update Attribute by id
 * @param {ObjectId} AttributeId
 * @param {Object} updateBody
 * @returns {Promise<Attribute>}
 */
const updateAttributeById = async (attributeId: number, updateBody: IAttributeUpdate): Promise<IAttribute> => {
  const attributeRepository = AppDataSource.getRepository(Attribute);
  const attribute = await attributeRepository.findOne({
    where: { id: attributeId },
  });
  if (!attribute) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Attribute not found!');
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
const deleteAttributeById = async (attributeId: number) => {
  const attributeRepository = AppDataSource.getRepository(Attribute);
  const attribute = await attributeRepository.findOne({
    where: { id: attributeId },
  });
  if (!attribute) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Attribute not found');
  }
  await attributeRepository.remove(attribute);
  return attribute;
};

export default {
  getAttributes,
  createAttribute,
  getAttributeById,
  updateAttributeById,
  deleteAttributeById,
};
