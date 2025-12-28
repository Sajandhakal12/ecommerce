// redis-client.js
const Redis = require('ioredis');
const config = require('./config/config');

const dbIndex = config.env === 'development' ? 0 : 1;

const redisClient = new Redis({
  host: config.redis.host || '127.0.0.1',
  port: config.redis.port || 6379,
  db: dbIndex,
  password: config.env === 'development' ? undefined : config.redis.password || 'avataRR',
  retryStrategy(times) {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
});

redisClient.on('error', (error) => {
  console.error(`Redis Error: ${error.message}`);
});

redisClient.on('connect', () => {
  console.log(`Connected to Redis DB: ${dbIndex}`);
});

redisClient.on('ready', () => {
  console.log('Redis is ready to accept commands');
});

redisClient.on('end', () => {
  console.log('Redis connection closed');
});

(async () => {
  try {
    await redisClient.ping();
    console.log('Redis connection test successful');
  } catch (error) {
    console.warn('Redis connection test failed:', error.message);
  }
})();

module.exports = redisClient;
