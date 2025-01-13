"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const redis_1 = require("redis");
let redisClient = {};
(() => __awaiter(void 0, void 0, void 0, function* () {
    redisClient = (0, redis_1.createClient)({ url: 'redis://0.0.0.0:6379/0' });
    redisClient.on('error', (error) => {
        console.error(`Error to connect Redis: ${error}`);
    });
    redisClient.on('connect', () => {
        console.log(`connected to redis`);
    });
    yield redisClient.connect();
}))();
exports.default = redisClient;
//# sourceMappingURL=redis-client.js.map