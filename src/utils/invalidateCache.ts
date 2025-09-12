const redisClient = require('../redis-client');

async function invalidateCache(pattern: any) {
  let cursor = 0;
  do {
    const resultKeys = await redisClient.scan(cursor, 'MATCH', pattern, 'COUNT', '100');
    if (resultKeys) {
      cursor = resultKeys.cursor;
      const keys = resultKeys.keys;
      keys.forEach(async function (key: any) {
        await redisClient.del(key);
      });
    }
  } while (cursor !== 0);
}

module.exports = invalidateCache;
