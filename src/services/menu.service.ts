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

  const order = options.sortBy
    ? (() => {
        const [key, orderOption] = options.sortBy.split(':');
        return { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
      })()
    : { createdAt: 'DESC' };

  const page = options.page || 1;
  const limit = options.limit || 10;
  const skip = (page - 1) * limit;

  // Use raw query for maximum performance if you don't need TypeORM entities
  const query = `
    SELECT 
      menu.*,
      JSON_AGG(DISTINCT children.*) FILTER (WHERE children.id IS NOT NULL) as children,
      JSON_AGG(DISTINCT products.*) FILTER (WHERE products.id IS NOT NULL) as products,
      JSON_AGG(DISTINCT categories.*) FILTER (WHERE categories.id IS NOT NULL) as categories
    FROM menu
    LEFT JOIN menu_children_children mcc ON menu.id = mcc.menu_id
    LEFT JOIN menu children ON children.id = mcc.children_id
    LEFT JOIN menu_products mp ON menu.id = mp.menu_id
    LEFT JOIN product products ON products.id = mp.product_id
    LEFT JOIN menu_categories mc ON menu.id = mc.menu_id
    LEFT JOIN category categories ON categories.id = mc.category_id
    WHERE ${buildWhereClause(filter)}
    GROUP BY menu.id
    ORDER BY menu.${Object.keys(order)[0]} ${Object.values(order)[0]}
    LIMIT $1 OFFSET $2
  `;

  const countQuery = `
    SELECT COUNT(*) FROM menu WHERE ${buildWhereClause(filter)}
  `;

  const [menus, totalResult] = await Promise.all([
    menuRepository.query(query, [limit, skip]),
    menuRepository.query(countQuery),
  ]);

  const total = parseInt(totalResult[0].count, 10);

  return {
    results: menus,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    totalResults: total,
  };
};

// Helper function to build WHERE clause
function buildWhereClause(filter: object): string {
  if (Object.keys(filter).length === 0) return '1=1';

  return Object.entries(filter)
    .map(([key, value], index) => {
      const param = `$${index + 1}`;
      return `${key} = ${param}`;
    })
    .join(' AND ');
}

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
