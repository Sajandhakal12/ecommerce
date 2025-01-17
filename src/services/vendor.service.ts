
    import { status as httpStatus } from 'http-status';
    import {Vendor} from '../entity';
    import ApiError from '../utils/ApiError';
    import { IVendor, IVendorUpdate } from '../interfaces';
    import { AppDataSource } from '../db';
    import { ObjectLiteral } from 'typeorm';

    
    /**
     * Query for vendor
     * @param {Object} filter - Mongo filter
     * @param {Object} options - Query options
     * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
     * @param {number} [options.limit] - Maximum number of results per page (default = 10)
     * @param {number} [options.page] - Current page (default = 1)
     * @returns {Promise<QueryResult>}
     */
    const getVendors = async (
        filter: object,
        options: { sortBy?: string; limit?: number; page?: number },
      ): Promise<{
        results: ObjectLiteral[];
        page: number;
        limit: number;
        totalPages: number;
        totalResults: number;
      }>=> {
        const vendorRepository = AppDataSource.getRepository(Vendor);
        const [vendors, total] = await vendorRepository.findAndCount({
          where: filter,
          order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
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
    const createVendor = async (vendorBody: IVendor): Promise<IVendor> => {
        const userRepository = AppDataSource.getRepository(Vendor);
        const vendor = new Vendor();
        Object.assign(vendor, vendorBody);
        await userRepository.save(vendor);
        return vendor;
    };
    
    /**
     * Get Vendor by id
     * @param {ObjectId} id
     * @returns {Promise<Vendor>}
     */
    const getVendorById = async (id:number): Promise<Vendor> => {
        const vendorRepository = AppDataSource.getRepository(Vendor);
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
    const updateVendorById = async (vendorId:number, updateBody: IVendorUpdate): Promise<IVendor> => {
        const vendorRepository = AppDataSource.getRepository(Vendor);
        const vendor = await vendorRepository.findOne({
          where: { id: vendorId },
        });
        if (!vendor) {
          throw new ApiError(httpStatus.NOT_FOUND, "Vendor not found!");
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
    const deleteVendorById = async (vendorId:number) => {
        const vendorRepository = AppDataSource.getRepository(Vendor);
        const vendor = await vendorRepository.findOne({
          where: { id: vendorId },
        });
        if (!vendor) {
          throw new ApiError(httpStatus.NOT_FOUND, 'Vendor not found');
        }
        await vendorRepository.remove(vendor);
        return vendor;
    };
    
    export default {
      getVendors,
      createVendor,
      getVendorById,
      updateVendorById,
      deleteVendorById,
    };
    