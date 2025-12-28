const { status: httpStatus } = require('http-status');
const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const paginate = require('../utils/paginate');

/**
 * Create a user
 * @param {Object} userBody
 * @returns {Promise<Object>}
 */
const createUser = async (userBody) => {
  if (userBody.email && (await getUserByEmail(userBody.email))) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
  }

  return prisma.users.create({
    data: userBody,
  });
};

/**
 * Query for users (with Pagination & Sorting)
 */
const queryUsers = async (filter, options) => {
  return paginate(prisma.users, filter, {
    ...options,
  });
};

/**
 * Get user by id
 */
const getUserById = async (id) => {
  // Use findUnique for primary keys
  return prisma.users.findUnique({
    where: { id },
  });
};

/**
 * Get user by email
 */
const getUserByEmail = async (email, select) => {
  // Default select fields if none provided
  const defaultSelect = {
    id: true,
    name: true,
    role: true,
    email: true,
    password: true,
    email_verified_at: true, // Changed from isEmailVerified to email_verified_at
    is_disabled: true,
    remember_token: true,
    created_at: true,
    updated_at: true,
  };

  return prisma.users.findFirst({
    where: { email },
    select: select || defaultSelect,
  });
};

/**
 * Update user by id
 */
const updateUserById = async (userId, updateBody) => {
  const user = await getUserById(userId);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }

  return prisma.users.update({
    where: { id: userId },
    data: updateBody,
  });
};

/**
 * Delete user by id
 */
const deleteUserById = async (userId) => {
  const user = await getUserById(userId);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }

  return prisma.users.delete({
    where: { id: userId },
  });
};

module.exports = {
  createUser,
  queryUsers,
  getUserById,
  getUserByEmail,
  updateUserById,
  deleteUserById,
};
