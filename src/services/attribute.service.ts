
    import { status as httpStatus } from 'http-status';
    import {Attribute} from '../entity';
    import ApiError from '../utils/ApiError';
    import { IAttribute, IAttributeUpdate } from '../interfaces';
    import { AppDataSource } from '../db';
    import { ObjectLiteral } from 'typeorm';

    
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
      }>=> {
        const attributeRepository = AppDataSource.getRepository(Attribute);
        const [attributes, total] = await attributeRepository.findAndCount({
          where: filter,
          order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
          take: options.limit,
          skip: (options.page - 1) * options.limit,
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
    const getAttributeById = async (id:number): Promise<Attribute> => {
        const attributeRepository = AppDataSource.getRepository(Attribute);
        const attribute = await attributeRepository.findOne({
          where: { id },
        });
        return attribute;
    };
    
    /**
     * Update Attribute by id
     * @param {ObjectId} AttributeId
     * @param {Object} updateBody
     * @returns {Promise<Attribute>}
     */
    const updateAttributeById = async (attributeId:number, updateBody: IAttributeUpdate): Promise<IAttribute> => {
        const attributeRepository = AppDataSource.getRepository(Attribute);
        const attribute = await attributeRepository.findOne({
          where: { id: attributeId },
        });
        if (!attribute) {
          throw new ApiError(httpStatus.NOT_FOUND, "Attribute not found!");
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
    const deleteAttributeById = async (attributeId:number) => {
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
    