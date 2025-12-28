const { status: httpStatus } = require('http-status');
const ApiError = require('../utils/ApiError');
const paginate = require('../utils/paginate');
const prisma = require('../config/prisma');

/**
 * Query for contactGroup
 * @param {Object} filter - Prisma filter object
 * @param {Object} options - Query options
 * @returns {Promise<Object>}
 */
const getContactGroups = async (filter, options) => {
  // If your paginate util is custom for Prisma:
  return paginate(prisma.contactGroup, filter, options);
};

/**
 * Create a ContactGroup
 * @param {Object} body
 * @returns {Promise<Object>}
 */
const createContactGroup = async (body) => {
  return prisma.contactGroup.create({
    data: body,
  });
};

/**
 * Get ContactGroup by id
 * @param {number} id
 * @returns {Promise<Object>}
 */
const getContactGroupById = async (id) => {
  return prisma.contactGroup.findUnique({
    where: { id: Number(id) },
  });
};

/**
 * Update ContactGroup by id
 */
const updateContactGroupById = async (id, updateBody) => {
  const item = await getContactGroupById(id);
  if (!item) {
    throw new ApiError(httpStatus.NOT_FOUND, 'ContactGroup not found!');
  }
  return prisma.contactGroup.update({
    where: { id: Number(id) },
    data: updateBody,
  });
};

/**
 * Delete ContactGroup by id
 */
const deleteContactGroupById = async (id) => {
  const item = await getContactGroupById(id);
  if (!item) {
    throw new ApiError(httpStatus.NOT_FOUND, 'ContactGroup not found');
  }
  return prisma.contactGroup.delete({
    where: { id: Number(id) },
  });
};

module.exports = {
  getContactGroups,
  createContactGroup,
  getContactGroupById,
  updateContactGroupById,
  deleteContactGroupById,
};
