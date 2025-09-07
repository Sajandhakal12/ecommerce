import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Faq } from '../entity';
import { IFaq, IFaqUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for faq
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getFaqs = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const faqRepository = AppDataSource.getRepository(Faq);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [faqs, total] = await faqRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
  });
  return {
    results: faqs,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Faq
 * @param {Object} faqBody
 * @returns {Promise<Faq>}
 */
const createFaq = async (faqBody: IFaq): Promise<IFaq> => {
  const userRepository = AppDataSource.getRepository(Faq);
  const faq = new Faq();
  Object.assign(faq, faqBody);
  await userRepository.save(faq);
  return faq;
};

/**
 * Get Faq by id
 * @param {ObjectId} id
 * @returns {Promise<Faq>}
 */
const getFaqById = async (id: number): Promise<Faq> => {
  const faqRepository = AppDataSource.getRepository(Faq);
  const faq = await faqRepository.findOne({
    where: { id },
  });
  return faq;
};

/**
 * Update Faq by id
 * @param {ObjectId} FaqId
 * @param {Object} updateBody
 * @returns {Promise<Faq>}
 */
const updateFaqById = async (faqId: number, updateBody: IFaqUpdate): Promise<IFaq> => {
  const faqRepository = AppDataSource.getRepository(Faq);
  const faq = await faqRepository.findOne({
    where: { id: faqId },
  });
  if (!faq) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Faq not found!');
  }
  Object.assign(faq, updateBody);
  const savedfaq = await faqRepository.save(faq);
  return savedfaq;
};

/**
 * Delete faq by id
 * @param {ObjectId} faqId
 * @returns {Promise<ANM>}
 */
const deleteFaqById = async (faqId: number) => {
  const faqRepository = AppDataSource.getRepository(Faq);
  const faq = await faqRepository.findOne({
    where: { id: faqId },
  });
  if (!faq) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Faq not found');
  }
  await faqRepository.remove(faq);
  return faq;
};

export default {
  getFaqs,
  createFaq,
  getFaqById,
  updateFaqById,
  deleteFaqById,
};
