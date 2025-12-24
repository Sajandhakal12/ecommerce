const Redis = require('ioredis');
const config = require('./config/config');

const dbIndex = config.env === 'development' ? '0' : '1';

const redisClient = new Redis({
  host: '127.0.0.1',
  port: 6379,
  db: parseInt(dbIndex, 10),
  password: config.env === 'dev' ? undefined : 'avataRR',
  retryStrategy(times) {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
});

redisClient.on('error', (error) => {
  console.error(`Redis Error: ${error.message}`);
});

redisClient.on('connect', () => {
  console.log(`Connected to Redis DB: ${dbIndex}`);
});

module.exports = redisClient;
