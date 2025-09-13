import { createClient, RedisClientType } from 'redis';
import config from './config/config';

let redisClient: RedisClientType = {} as RedisClientType;

let dbIndex = config.env === 'development' ? '0' : '1';

(async () => {
  redisClient = createClient({
    url: config.env === 'dev' ? `redis://127.0.0.1:6379/${dbIndex}` : `redis://:avataRR@127.0.0.1:6379/${dbIndex}`,
  });
  redisClient.on('error', (error: any) => {
    console.error(`Error to connect Redis: ${error}`);
  });
  redisClient.on('connect', () => {
    console.log(`connected to redis`);
  });
  await redisClient.connect();
})();

export default redisClient;
