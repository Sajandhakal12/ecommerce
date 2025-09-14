"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const redis_client_1 = __importDefault(require("../redis-client"));
async function invalidateCache(pattern) {
    let cursor = 0;
    do {
        // Use options object for SCAN
        const { cursor: nextCursor, keys } = await redis_client_1.default.scan(cursor, {
            MATCH: pattern,
            COUNT: 100,
        });
        cursor = Number(nextCursor); // ensure cursor is a number
        if (keys.length > 0) {
            // Delete all keys in parallel
            await Promise.all(keys.map((key) => redis_client_1.default.del(key)));
        }
    } while (cursor !== 0);
}
exports.default = invalidateCache;
//# sourceMappingURL=invalidateCache.js.map