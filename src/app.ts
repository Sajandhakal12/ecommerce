import express from 'express';
// import helmet from 'helmet';
import compression from 'compression';
import cors from 'cors';
import { status as httpStatus } from 'http-status';
import passport from 'passport';
import xss from 'xss-clean';
import config from './config/config';
import morgan from './config/morgan';
import { jwtStrategy } from './config/passport';
import { googleStrategy } from './config/passportGoogle';
import { errorConverter, errorHandler } from './middlewares/error';
import { authLimiter } from './middlewares/rateLimiter';
import routes from './routes/v1';
import tokenService from './services/token.service';
import ApiError from './utils/ApiError';

const app = express();

if (config.env !== 'test') {
  app.use(morgan.successHandler);
  app.use(morgan.errorHandler);
}

// set security HTTP headers
// app.use(helmet());

// parse json request body
app.use(express.json());

// parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// sanitize request data
app.use(xss());

// gzip compression
app.use(compression());

// enable cors
app.use(cors());
app.options('*', cors());

// jwt authentication
app.use(passport.initialize());
// app.use(passport.session());
passport.use('jwt', jwtStrategy);
passport.use('google', googleStrategy);

// limit repeated failed requests to auth endpoints
if (config.env === 'production') {
  app.use('/v1/auth', authLimiter);
}

// v1 api routes
app.use('/v1', routes);
app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
app.get(
  '/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login', session: false }),
  async (req, res) => {
    try {
      console.log(req.user, 'req.user');
      const tokens = await tokenService.generateAuthTokens(req.user);
      console.log(tokens, 'tokens');
      res.redirect(
        `https://demo.${req.hostname}/google/callback?accessToken=${tokens.access.token}&refreshToken=${tokens.refresh.token}`,
      );

      // res.redirect(
      //   `http://localhost:3000/google/callback?accessToken=${tokens.access.token}&refreshToken=${tokens.refresh.token}`,
      // );
    } catch (e) {
      console.log(e);
    }
  },
);

// send back a 404 error for any unknown api request
app.use((req, res, next) => {
  next(new ApiError(httpStatus.NOT_FOUND, 'Not found'));
});

// convert error to ApiError, if needed
app.use(errorConverter);

// handle error
app.use(errorHandler);

export default app;
