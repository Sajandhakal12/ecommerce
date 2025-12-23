import prisma from '../config/prisma';

/**
 * @param {Object} configBody
 * @returns {Promise<Object>}
 */
const createConfig = async (configBody) => {
  const existingConfig = await getConfig();

  if (existingConfig) {
    return prisma.config.update({
      where: { id: existingConfig.id },
      data: configBody,
    });
  }

  return prisma.config.create({
    data: configBody,
  });
};

/**
 * Get the first Config record found
 * @returns {Promise<Object>}
 */
const getConfig = async () => {
  return prisma.config.findFirst();
};

export default {
  getConfig,
  createConfig,
};
