const redisClient = require('../redis-client');

/**
 * Factory for Prisma Pagination
 * @param {Object} model - The Prisma model (e.g., prisma.users)
 * @param {Object} filter - The 'where' conditions
 * @param {Object} options - Query options
 * @param {number} [options.limit] - Max results per page (default: 10)
 * @param {number} [options.page] - Current page (default: 1)
 * @param {string} [options.sortBy] - Sort field and order (e.g., "createdAt:desc")
 * @param {Object} [options.include] - Relations to populate
 * @param {Object} [options.select] - Specific fields to return
 * @returns {Promise<Object>} - Paginated results object
 */
const paginate = async (model, filter = {}, options = {}) => {
  const limit = options.limit && parseInt(options.limit, 10) > 0 ? parseInt(options.limit, 10) : 10;
  const page = options.page && parseInt(options.page, 10) > 0 ? parseInt(options.page, 10) : 1;
  const skip = (page - 1) * limit;

  const modelName = options.modelName || 'default';
  const cacheKey = `prisma:${modelName}:` + JSON.stringify({ filter, options });

  try {
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return { ...JSON.parse(cachedData), cache: true };
    }
  } catch (err) {
    console.log('Redis Get Error:', err);
  }

  let orderBy = { createdAt: 'desc' };
  if (options.sortBy) {
    const [field, order] = options.sortBy.split(':');
    orderBy = { [field]: order.toLowerCase() === 'desc' ? 'desc' : 'asc' };
  }

  const query = {
    where: filter,
    take: limit,
    skip,
    orderBy,
  };

  if (options.select) query.select = options.select;
  else if (options.include) query.include = options.include;

  const [results, totalResults] = await Promise.all([model.findMany(query), model.count({ where: filter })]);

  const totalPages = Math.ceil(totalResults / limit);
  const response = {
    results,
    page,
    limit,
    totalPages,
    totalResults,
  };

  try {
    await redisClient.set(cacheKey, JSON.stringify(response), 'EX', 60);
  } catch (err) {
    console.log('Redis Set Error:', err);
  }

  return response;
};

module.exports = paginate;
