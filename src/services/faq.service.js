import { status as httpStatus } from 'http-status';
import prisma from '../db.js'; // Ensure your db.js exports the Prisma client
import ApiError from '../utils/ApiError.js';
import paginate from '../utils/paginate.js';

/**
 * Query for faq
 * @param {Object} filter - Mongo-style filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option format: field:(desc|asc)
 * @param {number} [options.limit] - Max results per page
 * @param {number} [options.page] - Current page
 * @returns {Promise<Object>}
 */
const getFaqs = async (filter, options) => {
  return paginate(prisma.faq, filter, {
    ...options,
  });
};

/**
 * Create a Faq
 * @param {Object} faqBody
 * @returns {Promise<Object>}
 */
const createFaq = async (faqBody) => {
  return prisma.faq.create({
    data: faqBody,
  });
};

/**
 * Get Faq by id
 * @param {number} id
 * @returns {Promise<Object>}
 */
const getFaqById = async (id) => {
  return prisma.faq.findUnique({
    where: { id: Number(id) },
  });
};

/**
 * Update Faq by id
 * @param {number} faqId
 * @param {Object} updateBody
 * @returns {Promise<Object>}
 */
const updateFaqById = async (faqId, updateBody) => {
  const faq = await getFaqById(faqId);
  if (!faq) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Faq not found!');
  }

  return prisma.faq.update({
    where: { id: Number(faqId) },
    data: updateBody,
  });
};

/**
 * Delete faq by id
 * @param {number} faqId
 * @returns {Promise<Object>}
 */
const deleteFaqById = async (faqId) => {
  const faq = await getFaqById(faqId);
  if (!faq) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Faq not found');
  }

  return prisma.faq.delete({
    where: { id: Number(faqId) },
  });
};

export default {
  getFaqs,
  createFaq,
  getFaqById,
  updateFaqById,
  deleteFaqById,
};
