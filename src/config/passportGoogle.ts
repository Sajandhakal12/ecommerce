import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { AppDataSource } from '../db';
import { User } from '../entity/user.entity';
import googleAuth from './googleAuth';

const googleStrategy = new GoogleStrategy(
  {
    clientID: googleAuth.web.client_id,
    clientSecret: googleAuth.web.client_secret,
    // callbackURL: 'https://avatartechsolutions.com/auth/google/callback',
    callbackURL: 'https://avatartechsolutions.com/auth/google/callback',
  },
  async (accessToken: string, refreshToken: string, profile: any, done: any) => {
    console.log(profile, 'profile');
    console.log(accessToken, 'accessToken');
    console.log(refreshToken, 'refreshToken');
    const userRepository = AppDataSource.getRepository(User);
    let user = await userRepository.findOne({ where: { googleId: profile.id } });
    const userData = profile._json;

    if (!user) {
      user = new User();
      user.googleId = userData.sub;
      user.name = userData.name;
      user.email = userData.email;
      user.image = userData.picture;
      await userRepository.save(user);
    } else {
      Object.assign(user, {
        googleId: userData.sub,
        name: userData.name,
        email: userData.email,
        image: userData.picture,
      });
      await userRepository.save(user);
    }
    return done(null, user);
  },
);

export { googleStrategy };
