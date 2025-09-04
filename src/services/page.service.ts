import { status as httpStatus } from 'http-status';
import { Page } from '../entity';
import ApiError from '../utils/ApiError';
import { IPage, IPageUpdate } from '../interfaces';
import { AppDataSource } from '../db';
import { ObjectLiteral } from 'typeorm';

/**
 * Query for page
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getPages = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const pageRepository = AppDataSource.getRepository(Page);
  const [pages, total] = await pageRepository.findAndCount({
    where: filter,
    order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
  });
  return {
    results: pages,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Page
 * @param {Object} pageBody
 * @returns {Promise<Page>}
 */
const createPage = async (pageBody: IPage): Promise<IPage> => {
  const userRepository = AppDataSource.getRepository(Page);
  const page = new Page();
  Object.assign(page, pageBody);
  await userRepository.save(page);
  return page;
};

/**
 * Get Page by id
 * @param {ObjectId} id
 * @returns {Promise<Page>}
 */
const getPageById = async (id: number): Promise<Page> => {
  const pageRepository = AppDataSource.getRepository(Page);
  const page = await pageRepository.findOne({
    where: { id },
  });
  return page;
};

/**
 * Update Page by id
 * @param {ObjectId} PageId
 * @param {Object} updateBody
 * @returns {Promise<Page>}
 */
const updatePageById = async (pageId: number, updateBody: IPageUpdate): Promise<any> => {
  const pageRepository = AppDataSource.getRepository(Page);
  const page = await pageRepository.findOne({
    where: { id: pageId },
  });
  if (!page) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Page not found!');
  }
  Object.assign(page, updateBody);
  const savedpage = await pageRepository.save(page);
  return savedpage;
};

/**
 * Delete page by id
 * @param {ObjectId} pageId
 * @returns {Promise<ANM>}
 */
const deletePageById = async (pageId: number) => {
  const pageRepository = AppDataSource.getRepository(Page);
  const page = await pageRepository.findOne({
    where: { id: pageId },
  });
  if (!page) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Page not found');
  }
  await pageRepository.remove(page);
  return page;
};

const getPageBySlug = async (slug: string) => {
  const pageRepository = AppDataSource.getRepository(Page);
  const page = await pageRepository.findOne({
    where: { slug },
  });
  return page;
};

export default {
  getPages,
  createPage,
  getPageById,
  updatePageById,
  deletePageById,
  getPageBySlug,
};
