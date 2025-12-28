const { ExtractJwt, Strategy: JwtStrategy } = require('passport-jwt');
const { tokenTypes } = require('./tokens');
const { defaultUser } = require('./defaultSelect');
const redisClient = require('../redis-client');
const config = require('./config');

const jwtOptions = {
  secretOrKey: config.jwt.secret,
  jwtFromRequest: ExtractJwt.fromExtractors([
    (req) => req?.cookies?.access_token,
    ExtractJwt.fromAuthHeaderAsBearerToken(),
    ExtractJwt.fromUrlQueryParameter('token'),
  ]),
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
        select: defaultUser,
      });
      if (!user) {
        return done(null, false);
      }
      await redisClient.set('user_' + payload.sub?.toString(), JSON.stringify(user), 'EX', 60);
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

module.exports = { jwtStrategy };
