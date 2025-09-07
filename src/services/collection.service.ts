import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Collection } from '../entity';
import { ICollection, ICollectionUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for collection
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCollections = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const collectionRepository = AppDataSource.getRepository(Collection);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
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
const createCollection = async (collectionBody: ICollection): Promise<ICollection> => {
  const userRepository = AppDataSource.getRepository(Collection);
  const collection = new Collection();
  Object.assign(collection, collectionBody);
  await userRepository.save(collection);
  return collection;
};

/**
 * Get Collection by id
 * @param {ObjectId} id
 * @returns {Promise<Collection>}
 */
const getCollectionById = async (id: number): Promise<Collection> => {
  const collectionRepository = AppDataSource.getRepository(Collection);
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
const updateCollectionById = async (collectionId: number, updateBody: ICollectionUpdate): Promise<ICollection> => {
  const collectionRepository = AppDataSource.getRepository(Collection);
  const collection = await collectionRepository.findOne({
    where: { id: collectionId },
  });
  if (!collection) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Collection not found!');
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
const deleteCollectionById = async (collectionId: number) => {
  const collectionRepository = AppDataSource.getRepository(Collection);
  const collection = await collectionRepository.findOne({
    where: { id: collectionId },
  });
  if (!collection) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Collection not found');
  }
  await collectionRepository.remove(collection);
  return collection;
};

export default {
  getCollections,
  createCollection,
  getCollectionById,
  updateCollectionById,
  deleteCollectionById,
};
