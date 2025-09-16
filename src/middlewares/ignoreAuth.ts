import { NextFunction, Request } from 'express';
import passport from 'passport';

const verifyCallback = (req: Request, resolve: any) => async (err: Error, user: any, info: string) => {
  req.user = user;
  resolve();
};

const ignoreAuth = () => async (req: Request, res: any, next: NextFunction) => {
  return new Promise((resolve) => {
    passport.authenticate('jwt', { session: false }, verifyCallback(req, resolve))(req, res, next);
  })
    .then(() => next())
    .catch((err) => next(err));
};

export default ignoreAuth;
