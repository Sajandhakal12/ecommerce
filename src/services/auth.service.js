const bcrypt = require('bcryptjs');
const { status: httpStatus } = require('http-status');
const { tokenTypes } = require('../config/tokens');
const ApiError = require('../utils/ApiError');
const invalidateCache = require('../utils/invalidateCache');
const tokenService = require('./token.service');
const userService = require('./user.service');
const prisma = require('../config/prisma');

/**
 * Login with email and password
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>}
 */
const loginUserWithEmailAndPassword = async (email, password) => {
  // Get user with password field
  const user = await userService.getUserByEmail(email, {
    id: true,
    name: true,
    role: true,
    email: true,
    password: true,
    email_verified_at: true,
  });

  if (!user || !user.password) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Incorrect email or password');
  }

  if (!(await bcrypt.compare(password, user.password))) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Incorrect email or password');
  }

  // Remove password from response
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

/**
 * Logout
 * @param {string} refreshToken
 * @returns {Promise<void>}
 */
const logout = async (refreshToken) => {
  const refreshTokenDoc = await prisma.token.findFirst({
    where: {
      token: refreshToken,
      type: tokenTypes.REFRESH,
      blacklisted: false,
    },
  });

  if (!refreshTokenDoc) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Not found');
  }

  await prisma.token.delete({
    where: { id: refreshTokenDoc.id },
  });
};

/**
 * Refresh auth tokens
 * @param {string} refreshToken
 * @returns {Promise<Object>}
 */
const refreshAuth = async (refreshToken) => {
  try {
    const refreshTokenDoc = await tokenService.verifyToken(refreshToken, tokenTypes.REFRESH);
    const user = await userService.getUserById(refreshTokenDoc.userId); // Use userId from token

    if (!user) {
      throw new Error();
    }

    await prisma.token.delete({
      where: { id: refreshTokenDoc.id },
    });

    return tokenService.generateAuthTokens(user);
  } catch (error) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Please authenticate');
  }
};

/**
 * Reset password
 * @param {string} resetPasswordToken
 * @param {string} newPassword
 * @returns {Promise<void>}
 */
const resetPassword = async (resetPasswordToken, newPassword) => {
  try {
    const resetPasswordTokenDoc = await tokenService.verifyToken(resetPasswordToken, tokenTypes.RESET_PASSWORD);
    const user = await userService.getUserById(resetPasswordTokenDoc.userId);

    if (!user) {
      throw new Error();
    }

    await userService.updateUserById(user.id, { password: newPassword });

    await prisma.token.deleteMany({
      where: {
        userId: user.id,
        type: tokenTypes.RESET_PASSWORD,
      },
    });
  } catch (error) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Password reset failed');
  }
};

/**
 * Verify email
 * @param {string} verifyEmailToken
 * @returns {Promise<void>}
 */
const verifyEmail = async (verifyEmailToken) => {
  try {
    const verifyEmailTokenDoc = await tokenService.verifyToken(verifyEmailToken, tokenTypes.VERIFY_EMAIL);
    const user = await userService.getUserById(verifyEmailTokenDoc.userId);

    if (!user) {
      throw new Error();
    }

    // Delete all verification tokens for this user
    await prisma.token.deleteMany({
      where: {
        userId: user.id,
        type: tokenTypes.VERIFY_EMAIL,
      },
    });

    // Update email verification status
    await userService.updateUserById(user.id, {
      email_verified_at: new Date(),
    });

    await invalidateCache(`user_${user.id}*`);
  } catch (error) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Email verification failed');
  }
};

module.exports = {
  loginUserWithEmailAndPassword,
  refreshAuth,
  logout,
  resetPassword,
  verifyEmail,
};
