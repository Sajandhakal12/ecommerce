
    import { status as httpStatus } from 'http-status';
    import {Brand} from '../entity';
    import ApiError from '../utils/ApiError';
    import { IBrand, IBrandUpdate } from '../interfaces';
    import { AppDataSource } from '../db';
    import { ObjectLiteral } from 'typeorm';

    
    /**
     * Query for brand
     * @param {Object} filter - Mongo filter
     * @param {Object} options - Query options
     * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
     * @param {number} [options.limit] - Maximum number of results per page (default = 10)
     * @param {number} [options.page] - Current page (default = 1)
     * @returns {Promise<QueryResult>}
     */
    const getBrands = async (
        filter: object,
        options: { sortBy?: string; limit?: number; page?: number },
      ): Promise<{
        results: ObjectLiteral[];
        page: number;
        limit: number;
        totalPages: number;
        totalResults: number;
      }>=> {
        const brandRepository = AppDataSource.getRepository(Brand);
        const [brands, total] = await brandRepository.findAndCount({
          where: filter,
          order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
          take: options.limit,
          skip: (options.page - 1) * options.limit,
        });
        return {
          results: brands,
          page: options.page,
          limit: options.limit,
          totalPages: Math.ceil(total / options.limit),
          totalResults: total,
        };
    };
    
    /**
     * Create a Brand
     * @param {Object} brandBody
     * @returns {Promise<Brand>}
     */
    const createBrand = async (brandBody: IBrand): Promise<IBrand> => {
        const userRepository = AppDataSource.getRepository(Brand);
        const brand = new Brand();
        Object.assign(brand, brandBody);
        await userRepository.save(brand);
        return brand;
    };
    
    /**
     * Get Brand by id
     * @param {ObjectId} id
     * @returns {Promise<Brand>}
     */
    const getBrandById = async (id:number): Promise<Brand> => {
        const brandRepository = AppDataSource.getRepository(Brand);
        const brand = await brandRepository.findOne({
          where: { id },
        });
        return brand;
    };
    
    /**
     * Update Brand by id
     * @param {ObjectId} BrandId
     * @param {Object} updateBody
     * @returns {Promise<Brand>}
     */
    const updateBrandById = async (brandId:number, updateBody: IBrandUpdate): Promise<IBrand> => {
        const brandRepository = AppDataSource.getRepository(Brand);
        const brand = await brandRepository.findOne({
          where: { id: brandId },
        });
        if (!brand) {
          throw new ApiError(httpStatus.NOT_FOUND, "Brand not found!");
        }
        Object.assign(brand, updateBody);
        const savedbrand = await brandRepository.save(brand);
        return savedbrand;
    };
    
    /**
     * Delete brand by id
     * @param {ObjectId} brandId
     * @returns {Promise<ANM>}
     */
    const deleteBrandById = async (brandId:number) => {
        const brandRepository = AppDataSource.getRepository(Brand);
        const brand = await brandRepository.findOne({
          where: { id: brandId },
        });
        if (!brand) {
          throw new ApiError(httpStatus.NOT_FOUND, 'Brand not found');
        }
        await brandRepository.remove(brand);
        return brand;
    };
    
    export default {
      getBrands,
      createBrand,
      getBrandById,
      updateBrandById,
      deleteBrandById,
    };
    