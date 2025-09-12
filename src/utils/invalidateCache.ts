const redisClient = require('../redis-client');

async function invalidateCache(pattern: any) {
  let cursor = 0;

  do {
    // Use options object for SCAN
    const { cursor: nextCursor, keys } = await redisClient.scan(cursor, {
      MATCH: pattern,
      COUNT: 100,
    });

    cursor = Number(nextCursor); // ensure cursor is a number

    if (keys.length > 0) {
      // Delete all keys in parallel
      await Promise.all(keys.map((key: any) => redisClient.del(key)));
    }
  } while (cursor !== 0);
}

module.exports = invalidateCache;
