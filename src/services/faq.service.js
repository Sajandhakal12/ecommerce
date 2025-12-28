const { status: httpStatus } = require('http-status');
const ApiError = require('../utils/ApiError');
const paginate = require('../utils/paginate');
const prisma = require('../config/prisma');

/**
 * Query for faq
 * @param {Object} filter - Prisma filter object
 * @param {Object} options - Query options
 * @returns {Promise<Object>}
 */
const getFaqs = async (filter, options) => {
  // If your paginate util is custom for Prisma:
  return paginate(prisma.faq, filter, options);
};

/**
 * Create a Faq
 * @param {Object} body
 * @returns {Promise<Object>}
 */
const createFaq = async (body) => {
  return prisma.faq.create({
    data: body,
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
 */
const updateFaqById = async (id, updateBody) => {
  const item = await getFaqById(id);
  if (!item) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Faq not found!');
  }
  return prisma.faq.update({
    where: { id: Number(id) },
    data: updateBody,
  });
};

/**
 * Delete Faq by id
 */
const deleteFaqById = async (id) => {
  const item = await getFaqById(id);
  if (!item) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Faq not found');
  }
  return prisma.faq.delete({
    where: { id: Number(id) },
  });
};

module.exports = {
  getFaqs,
  createFaq,
  getFaqById,
  updateFaqById,
  deleteFaqById,
};
