import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Menu } from '../entity';
import { IMenu, IMenuUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for menu
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getMenus = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const menuRepository = AppDataSource.getRepository(Menu);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [menus, total] = await menuRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
    relations: [
      'children',
      'children.children',
      'parent',
      'products',
      'children.products',
      'children.children.products',
      'children.categories',
      'children.children.categories',
      'collections',
      'categories',
    ],
  });
  return {
    results: menus,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Menu
 * @param {Object} menuBody
 * @returns {Promise<Menu>}
 */
const createMenu = async (menuBody: IMenu): Promise<IMenu> => {
  const userRepository = AppDataSource.getRepository(Menu);
  const menu = new Menu();
  Object.assign(menu, menuBody);
  await userRepository.save(menu);
  return menu;
};

/**
 * Get Menu by id
 * @param {ObjectId} id
 * @returns {Promise<Menu>}
 */
const getMenuById = async (id: number): Promise<Menu> => {
  const menuRepository = AppDataSource.getRepository(Menu);
  const menu = await menuRepository.findOne({
    where: { id },
    relations: ['parent', 'children', 'products', 'children.children', 'children.products', 'collections', 'categories'],
  });
  return menu;
};

/**
 * Update Menu by id
 * @param {ObjectId} MenuId
 * @param {Object} updateBody
 * @returns {Promise<Menu>}
 */
const updateMenuById = async (menuId: number, updateBody: IMenuUpdate): Promise<IMenu> => {
  const menuRepository = AppDataSource.getRepository(Menu);
  const menu = await menuRepository.findOne({
    where: { id: menuId },
  });
  if (!menu) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Menu not found!');
  }
  Object.assign(menu, updateBody);
  const savedmenu = await menuRepository.save(menu);
  return savedmenu;
};

/**
 * Delete menu by id
 * @param {ObjectId} menuId
 * @returns {Promise<ANM>}
 */
const deleteMenuById = async (menuId: number) => {
  const menuRepository = AppDataSource.getRepository(Menu);
  const menu = await menuRepository.findOne({
    where: { id: menuId },
  });
  if (!menu) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Menu not found');
  }
  await menuRepository.remove(menu);
  return menu;
};

export default {
  getMenus,
  createMenu,
  getMenuById,
  updateMenuById,
  deleteMenuById,
};
