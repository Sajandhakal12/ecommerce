const redisClient = require('../redis-client');

/**
 * Invalidate cache by pattern using ioredis
 * @param {string} pattern - Redis key pattern to match (e.g., 'user:*', 'dashboard:*')
 * @returns {Promise<number>} - Number of keys deleted
 */
async function invalidateCache(pattern) {
  try {
    const patterns = [pattern];
    patterns.push('dashboard_*');

    let totalDeleted = 0;

    for (const pat of patterns) {
      let cursor = '0';
      const deletedKeys = [];

      do {
        const [nextCursor, keys] = await redisClient.scan(cursor, 'MATCH', pat, 'COUNT', 100);

        cursor = nextCursor;

        if (keys.length > 0) {
          deletedKeys.push(...keys);
        }
      } while (cursor !== '0');

      if (deletedKeys.length > 0) {
        const deletedCount = await redisClient.del(...deletedKeys);
        totalDeleted += deletedCount;
      }
    }

    return totalDeleted;
  } catch (error) {
    console.log('Error invalidating cache:', error);
  }
}

module.exports = invalidateCache;
