import { ExtractJwt, Strategy as JwtStrategy } from 'passport-jwt';
import { AppDataSource } from '../db';
import { User } from '../entity';
import { IUser } from '../interfaces';
import redisClient from '../redis-client';
import config from './config';
import { tokenTypes } from './tokens';

declare global {
  namespace Express {
    interface User extends IUser {}
  }
}

const jwtOptions = {
  secretOrKey: config.jwt.secret,
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
};

const jwtVerify = async (payload: { type: string; sub: any }, done: (arg0: unknown, arg1: any) => void) => {
  try {
    if (payload.type !== tokenTypes.ACCESS) {
      throw new Error('Invalid token type');
    }

    console.log(payload, 'payload');
    let user;
    let cache = false;

    const userInfo = await redisClient.get(payload.sub?.toString());
    console.log(userInfo, 'userInfo');
    if (userInfo) {
      user = JSON.parse(userInfo);
      cache = true;
    } else {
      const userRepository = AppDataSource.getRepository(User);
      const user = await userRepository.findOne({
        where: { id: parseInt(payload.sub) },
      });
      console.log(user, 'user fetch');
      if (!user) {
        return done(null, false);
      }
      await redisClient.set(payload.sub?.toString(), JSON.stringify(user), { EX: 60 });
    }

    console.log(user, 'user');
    if (!user) {
      return done(null, false);
    }
    user.cache = cache;
    done(null, user);
  } catch (error) {
    console.log(error, 'error');
    done(error, false);
  }
};

const jwtStrategy = new JwtStrategy(jwtOptions, jwtVerify);

export { jwtStrategy };
