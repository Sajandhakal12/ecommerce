import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { AppDataSource } from '../db';
import { User } from '../entity/user.entity';
import configs from './config';
import googleAuth from './googleAuth';

const googleStrategy = new GoogleStrategy(
  {
    clientID: googleAuth.web.client_id,
    clientSecret: googleAuth.web.client_secret,
    callbackURL: configs.weblink + 'auth/google/callback',
    // callbackURL: 'http://localhost:3000/auth/google/callback',
  },
  async (accessToken: string, refreshToken: string, profile: any, done: any) => {
    console.log(profile, 'user');
    console.log(configs.weblink, 'weblink');

    const userData = profile._json;
    const userRepository = AppDataSource.getRepository(User);
    let user = await userRepository.findOne({ where: { email: userData.email } });

    if (!user) {
      user = new User();
      user.googleId = userData.sub;
      user.name = userData.name;
      user.email = userData.email;
      user.image = userData.picture;
      user.isEmailVerified = true;
      await userRepository.save(user);
    } else {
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
  },
);

export { googleStrategy };
