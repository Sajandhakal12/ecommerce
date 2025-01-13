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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtStrategy = void 0;
const passport_jwt_1 = require("passport-jwt");
const config_1 = __importDefault(require("./config"));
const tokens_1 = require("./tokens");
const db_1 = require("../db");
const entity_1 = require("../entity");
const jwtOptions = {
    secretOrKey: config_1.default.jwt.secret,
    jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
};
const jwtVerify = (payload, done) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (payload.type !== tokens_1.tokenTypes.ACCESS) {
            throw new Error('Invalid token type');
        }
        // let user;
        let cache = false;
        console.log('userInfo', payload);
        // const userInfo = await redisClient.get(payload.sub);
        // if (userInfo) {
        //   user = JSON.parse(userInfo);
        //   cache = true;
        // } else {
        const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
        const user = yield userRepository.findOne({
            where: { id: parseInt(payload.sub) },
        });
        // await redisClient.set(payload.sub, JSON.stringify(user), { EX: 60 });
        // }
        console.log(user);
        if (!user) {
            return done(null, false);
        }
        // user.cache = cache;
        done(null, user);
    }
    catch (error) {
        done(error, false);
    }
});
const jwtStrategy = new passport_jwt_1.Strategy(jwtOptions, jwtVerify);
exports.jwtStrategy = jwtStrategy;
//# sourceMappingURL=passport.js.map