"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtStrategy = void 0;
const passport_jwt_1 = require("passport-jwt");
const db_1 = require("../db");
const entity_1 = require("../entity");
const redis_client_1 = __importDefault(require("../redis-client"));
const config_1 = __importDefault(require("./config"));
const tokens_1 = require("./tokens");
const jwtOptions = {
    secretOrKey: config_1.default.jwt.secret,
    jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
};
const jwtVerify = async (payload, done) => {
    try {
        if (payload.type !== tokens_1.tokenTypes.ACCESS) {
            throw new Error('Invalid token type');
        }
        console.log(payload, 'payload');
        let user;
        let cache = false;
        const userInfo = await redis_client_1.default.get(payload.sub?.toString());
        if (userInfo) {
            user = JSON.parse(userInfo);
            cache = true;
        }
        else {
            const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
            user = await userRepository.findOne({
                where: { id: parseInt(payload.sub) },
            });
            if (!user) {
                return done(null, false);
            }
            await redis_client_1.default.set(payload.sub?.toString(), JSON.stringify(user), { EX: 60 });
        }
        if (!user) {
            return done(null, false);
        }
        user.cache = cache;
        done(null, user);
    }
    catch (error) {
        done(error, false);
    }
};
const jwtStrategy = new passport_jwt_1.Strategy(jwtOptions, jwtVerify);
exports.jwtStrategy = jwtStrategy;
//# sourceMappingURL=passport.js.map