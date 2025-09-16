import redisClient from '../redis-client';

async function invalidateCache(pattern: string) {
  const patterns = [pattern];
  patterns.push('dashboard_*');

  for (const pat of patterns) {
    let cursor = 0;

    do {
      const { cursor: nextCursor, keys } = await redisClient.scan(cursor, {
        MATCH: pat,
        COUNT: 100,
      });

      cursor = Number(nextCursor);

      if (keys.length > 0) {
        await Promise.all(keys.map((key) => redisClient.del(key)));
      }
    } while (cursor !== 0);
  }
}

export default invalidateCache;
