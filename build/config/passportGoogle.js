"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.googleStrategy = void 0;
const passport_google_oauth20_1 = require("passport-google-oauth20");
const db_1 = require("../db");
const user_entity_1 = require("../entity/user.entity");
const config_1 = __importDefault(require("./config"));
const googleAuth_1 = __importDefault(require("./googleAuth"));
const googleStrategy = new passport_google_oauth20_1.Strategy({
    clientID: googleAuth_1.default.web.client_id,
    clientSecret: googleAuth_1.default.web.client_secret,
    callbackURL: config_1.default.weblink + 'auth/google/callback',
    // callbackURL: 'http://localhost:3000/auth/google/callback',
}, async (accessToken, refreshToken, profile, done) => {
    console.log(profile, 'user');
    console.log(config_1.default.weblink, 'weblink');
    const userData = profile._json;
    const userRepository = db_1.AppDataSource.getRepository(user_entity_1.User);
    let user = await userRepository.findOne({ where: { email: userData.email } });
    if (!user) {
        user = new user_entity_1.User();
        user.googleId = userData.sub;
        user.name = userData.name;
        user.email = userData.email;
        user.image = userData.picture;
        user.isEmailVerified = true;
        await userRepository.save(user);
    }
    else {
        Object.assign(user, {
            googleId: userData.sub,
            name: userData.name,
            email: userData.email,
            image: userData.picture,
            isEmailVerified: true,
        });
        await userRepository.save(user);
    }
    return done(null, user);
});
exports.googleStrategy = googleStrategy;
//# sourceMappingURL=passportGoogle.js.map