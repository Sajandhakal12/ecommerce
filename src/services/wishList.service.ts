
    import { status as httpStatus } from 'http-status';
    import {WishList} from '../entity';
    import ApiError from '../utils/ApiError';
    import { IWishList, IWishListUpdate } from '../interfaces';
    import { AppDataSource } from '../db';
    import { ObjectLiteral } from 'typeorm';

    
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
      }>=> {
        const wishListRepository = AppDataSource.getRepository(WishList);
        const [wishLists, total] = await wishListRepository.findAndCount({
          where: filter,
          order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
          take: options.limit,
          skip: (options.page - 1) * options.limit,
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
     * Create a WishList
     * @param {Object} wishListBody
     * @returns {Promise<WishList>}
     */
    const createWishList = async (wishListBody: IWishList): Promise<IWishList> => {
        const userRepository = AppDataSource.getRepository(WishList);
        const wishList = new WishList();
        Object.assign(wishList, wishListBody);
        await userRepository.save(wishList);
        return wishList;
    };
    
    /**
     * Get WishList by id
     * @param {ObjectId} id
     * @returns {Promise<WishList>}
     */
    const getWishListById = async (id:number): Promise<WishList> => {
        const wishListRepository = AppDataSource.getRepository(WishList);
        const wishList = await wishListRepository.findOne({
          where: { id },
        });
        return wishList;
    };
    
    /**
     * Update WishList by id
     * @param {ObjectId} WishListId
     * @param {Object} updateBody
     * @returns {Promise<WishList>}
     */
    const updateWishListById = async (wishListId:number, updateBody: IWishListUpdate): Promise<IWishList> => {
        const wishListRepository = AppDataSource.getRepository(WishList);
        const wishList = await wishListRepository.findOne({
          where: { id: wishListId },
        });
        if (!wishList) {
          throw new ApiError(httpStatus.NOT_FOUND, "WishList not found!");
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
    const deleteWishListById = async (wishListId:number) => {
        const wishListRepository = AppDataSource.getRepository(WishList);
        const wishList = await wishListRepository.findOne({
          where: { id: wishListId },
        });
        if (!wishList) {
          throw new ApiError(httpStatus.NOT_FOUND, 'WishList not found');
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
    