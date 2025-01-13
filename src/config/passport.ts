import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import config from './config';
import { tokenTypes } from './tokens';
import redisClient from '../redis-client';
import { AppDataSource } from '../db';
import { User } from '../entity';
import { IUser } from '../interfaces';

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

    // let user;
    let cache = false;
    console.log('userInfo', payload);

    // const userInfo = await redisClient.get(payload.sub);
    // if (userInfo) {
    //   user = JSON.parse(userInfo);
    //   cache = true;
    // } else {
    const userRepository = AppDataSource.getRepository(User);
    const user = await userRepository.findOne({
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
  } catch (error) {
    done(error, false);
  }
};

const jwtStrategy = new JwtStrategy(jwtOptions, jwtVerify);

export { jwtStrategy };
