import { createClient } from 'ioredis';
import config from './config/config.js';

let redisClient = {};

let dbIndex = config.env === 'development' ? '0' : '1';

(async () => {
  redisClient = createClient({
    url: config.env === 'dev' ? `redis://127.0.0.1:6379/${dbIndex}` : `redis://:avataRR@127.0.0.1:6379/${dbIndex}`,
  });
  redisClient.on('error', (error) => {
    console.error(`Error to connect Redis: ${error}`);
  });
  redisClient.on('connect', () => {
    console.log(`connected to redis`);
  });
  await redisClient.connect();
})();

export default redisClient;
