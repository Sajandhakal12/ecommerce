import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Category } from '../entity';
import { ICategory, ICategoryUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for category
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCategorys = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const categoryRepository = AppDataSource.getRepository(Category);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [categorys, total] = await categoryRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
    relations: ['parentCategory', 'brands'],
  });
  return {
    results: categorys,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Category
 * @param {Object} categoryBody
 * @returns {Promise<Category>}
 */
const createCategory = async (categoryBody: ICategory): Promise<ICategory> => {
  const userRepository = AppDataSource.getRepository(Category);
  const category = new Category();
  Object.assign(category, categoryBody);
  await userRepository.save(category);
  return category;
};

/**
 * Get Category by id
 * @param {ObjectId} id
 * @returns {Promise<Category>}
 */
const getCategoryById = async (id: number): Promise<Category> => {
  const categoryRepository = AppDataSource.getRepository(Category);
  const category = await categoryRepository.findOne({
    where: { id },
    relations: ['parentCategory', 'brands'],
    select: {
      parentCategory: {
        id: true,
        name: true,
      },
    },
  });
  return category;
};

/**
 * Update Category by id
 * @param {ObjectId} CategoryId
 * @param {Object} updateBody
 * @returns {Promise<Category>}
 */
const updateCategoryById = async (categoryId: number, updateBody: ICategoryUpdate): Promise<ICategory> => {
  const categoryRepository = AppDataSource.getRepository(Category);
  const category = await categoryRepository.findOne({
    where: { id: categoryId },
  });
  if (!category) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Category not found!');
  }
  Object.assign(category, updateBody);
  const savedcategory = await categoryRepository.save(category);
  return savedcategory;
};

/**
 * Delete category by id
 * @param {ObjectId} categoryId
 * @returns {Promise<ANM>}
 */
const deleteCategoryById = async (categoryId: number) => {
  const categoryRepository = AppDataSource.getRepository(Category);
  const category = await categoryRepository.findOne({
    where: { id: categoryId },
  });
  if (!category) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Category not found');
  }
  await categoryRepository.remove(category);
  return category;
};

export default {
  getCategorys,
  createCategory,
  getCategoryById,
  updateCategoryById,
  deleteCategoryById,
};
