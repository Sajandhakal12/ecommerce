import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Wishlist } from '../entity';
import { IWishList, IWishListUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for wishList
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getWishLists = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const wishListRepository = AppDataSource.getRepository(Wishlist);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [wishLists, total] = await wishListRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
    relations: ['user', 'product'],
  });
  return {
    results: wishLists,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Wishlist
 * @param {Object} wishListBody
 * @returns {Promise<Wishlist>}
 */
const createWishList = async (wishListBody: IWishList): Promise<IWishList> => {
  const wishlistRepository = AppDataSource.getRepository(Wishlist);

  const existing = await wishlistRepository.findOne({
    where: {
      user: { id: wishListBody.user } as any,
      product: { id: wishListBody.product } as any,
    },
    relations: ['user', 'product'],
  });

  if (existing) {
    return existing; // or throw an error like "Already in wishlist"
  }

  const wishList = new Wishlist();
  Object.assign(wishList, wishListBody);
  await wishlistRepository.save(wishList);
  return wishList;
};

/**
 * Get Wishlist by id
 * @param {ObjectId} id
 * @returns {Promise<Wishlist>}
 */
const getWishListById = async (id: number): Promise<Wishlist> => {
  const wishListRepository = AppDataSource.getRepository(Wishlist);
  const wishList = await wishListRepository.findOne({
    where: { id },
    relations: ['user', 'product'],
  });
  return wishList;
};

/**
 * Update Wishlist by id
 * @param {ObjectId} WishListId
 * @param {Object} updateBody
 * @returns {Promise<Wishlist>}
 */
const updateWishListById = async (wishListId: number, updateBody: IWishListUpdate): Promise<IWishList> => {
  const wishListRepository = AppDataSource.getRepository(Wishlist);
  const wishList = await wishListRepository.findOne({
    where: { id: wishListId },
  });
  if (!wishList) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Wishlist not found!');
  }
  Object.assign(wishList, updateBody);
  const savedwishList = await wishListRepository.save(wishList);
  return savedwishList;
};

/**
 * Delete wishList by id
 * @param {ObjectId} wishListId
 * @returns {Promise<ANM>}
 */
const deleteWishListById = async (wishListId: number, userId?: number) => {
  const wishListRepository = AppDataSource.getRepository(Wishlist);

  const condition: any = {
    id: wishListId,
  };

  if (userId) {
    condition.user = userId;
  }
  const wishList = await wishListRepository.findOne({
    where: condition,
  });
  if (!wishList) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Wishlist not found');
  }
  await wishListRepository.remove(wishList);
  return wishList;
};

export default {
  getWishLists,
  createWishList,
  getWishListById,
  updateWishListById,
  deleteWishListById,
};
