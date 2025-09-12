import { createClient, RedisClientType } from 'redis';

let redisClient: RedisClientType = {} as RedisClientType;

(async () => {
  redisClient = createClient({ url: 'redis://:avataRR@127.0.0.1:6379/0' });
  redisClient.on('error', (error: any) => {
    console.error(`Error to connect Redis: ${error}`);
  });
  redisClient.on('connect', () => {
    console.log(`connected to redis`);
  });
  await redisClient.connect();
})();

export default redisClient;
