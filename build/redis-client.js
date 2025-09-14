"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const redis_1 = require("redis");
const config_1 = __importDefault(require("./config/config"));
let redisClient = {};
let dbIndex = config_1.default.env === 'development' ? '0' : '1';
(async () => {
    redisClient = (0, redis_1.createClient)({
        url: config_1.default.env === 'dev' ? `redis://127.0.0.1:6379/${dbIndex}` : `redis://:avataRR@127.0.0.1:6379/${dbIndex}`,
    });
    redisClient.on('error', (error) => {
        console.error(`Error to connect Redis: ${error}`);
    });
    redisClient.on('connect', () => {
        console.log(`connected to redis`);
    });
    await redisClient.connect();
})();
exports.default = redisClient;
//# sourceMappingURL=redis-client.js.map