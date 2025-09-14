"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const db_1 = require("../db");
const entity_1 = require("../entity");
const ApiError_1 = __importDefault(require("../utils/ApiError"));
/**
 * Query for menu
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getMenus = async (filter, options) => {
    const menuRepository = db_1.AppDataSource.getRepository(entity_1.Menu);
    let order;
    if (options.sortBy) {
        const [key, orderOption] = options.sortBy.split(':');
        order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
    }
    else {
        order = { createdAt: 'DESC' };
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
const createMenu = async (menuBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Menu);
    const menu = new entity_1.Menu();
    Object.assign(menu, menuBody);
    await userRepository.save(menu);
    return menu;
};
/**
 * Get Menu by id
 * @param {ObjectId} id
 * @returns {Promise<Menu>}
 */
const getMenuById = async (id) => {
    const menuRepository = db_1.AppDataSource.getRepository(entity_1.Menu);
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
const updateMenuById = async (menuId, updateBody) => {
    const menuRepository = db_1.AppDataSource.getRepository(entity_1.Menu);
    const menu = await menuRepository.findOne({
        where: { id: menuId },
    });
    if (!menu) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Menu not found!');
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
const deleteMenuById = async (menuId) => {
    const menuRepository = db_1.AppDataSource.getRepository(entity_1.Menu);
    const menu = await menuRepository.findOne({
        where: { id: menuId },
    });
    if (!menu) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'Menu not found');
    }
    await menuRepository.remove(menu);
    return menu;
};
exports.default = {
    getMenus,
    createMenu,
    getMenuById,
    updateMenuById,
    deleteMenuById,
};
//# sourceMappingURL=menu.service.js.map