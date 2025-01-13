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
const redisClient = require('../redis-client');
function invalidateCache(pattern) {
    return __awaiter(this, void 0, void 0, function* () {
        let cursor = 0;
        do {
            const resultKeys = yield redisClient.scan(cursor, 'MATCH', pattern, 'COUNT', '100');
            if (resultKeys) {
                cursor = resultKeys.cursor;
                const keys = resultKeys.keys;
                keys.forEach(function (key) {
                    return __awaiter(this, void 0, void 0, function* () {
                        yield redisClient.del(key);
                    });
                });
            }
        } while (cursor !== 0);
    });
}
exports.default = invalidateCache;
//# sourceMappingURL=invalidateCache.js.map