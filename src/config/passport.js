import { ExtractJwt, Strategy as JwtStrategy } from 'passport-jwt';
import redisClient from '../redis-client.js';
import config from './config.js';
import { tokenTypes } from './tokens.js';

const jwtOptions = {
  secretOrKey: config.jwt.secret,
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
};

const jwtVerify = async (payload, done) => {
  try {
    if (payload.type !== tokenTypes.ACCESS) {
      throw new Error('Invalid token type');
    }

    let user;
    let cache = false;

    const userInfo = await redisClient.get('user_' + payload.sub?.toString());
    if (userInfo) {
      user = JSON.parse(userInfo);
      cache = true;
    } else {
      user = await prisma.users.findUnique({
        where: { id: parseInt(payload.sub) },
      });
      if (!user) {
        return done(null, false);
      }
      await redisClient.set('user_' + payload.sub?.toString(), JSON.stringify(user), { EX: 60 });
    }

    if (!user) {
      return done(null, false);
    }
    user.cache = cache;
    done(null, user);
  } catch (error) {
    done(error, false);
  }
};

const jwtStrategy = new JwtStrategy(jwtOptions, jwtVerify);

export { jwtStrategy };
