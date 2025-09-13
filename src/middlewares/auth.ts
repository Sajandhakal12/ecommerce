import { NextFunction, Request } from 'express';
import { status as httpStatus } from 'http-status';
import passport from 'passport';
import { roleRights } from '../config/roles';
import ApiError from '../utils/ApiError';

const sendPermissionError = (reject: any, message = '') => {
  const [status, messageText]: any = message.split(':');
  reject(new ApiError(status || 403, messageText || "You don't have enough permission to perform this action"));
};

const verifyCallback =
  (req: Request, resolve: any, reject: any, requiredRights: string) => async (err: Error, user: any, info: string) => {
    console.log(err, user, info);
    if (err || info || !user) {
      return reject(new ApiError(httpStatus.UNAUTHORIZED, 'Please authenticate'));
    }
    req.user = user;

    if (requiredRights) {
      let userRights = roleRights[user.role as 'admin' | 'user'];
      if (!userRights) {
        return sendPermissionError(reject);
      }

      const staticPermissions = userRights.static;

      if (staticPermissions && staticPermissions.includes(requiredRights)) {
        return resolve();
      }

      const dynamicPermissions = userRights.dynamic;
      if (dynamicPermissions) {
        const permissionCondition = dynamicPermissions[requiredRights];
        if (!permissionCondition) {
          return sendPermissionError(reject);
        }

        const isPermissionAvailable = await permissionCondition(req);
        if (!isPermissionAvailable) {
          return sendPermissionError(reject);
        }
        if (typeof isPermissionAvailable === 'string') {
          return sendPermissionError(reject, isPermissionAvailable);
        }

        return resolve();
      }
      return sendPermissionError(reject);
    }

    resolve();
  };

const auth = (requiredRights?: string) => async (req: Request, res: any, next: NextFunction) => {
  return new Promise((resolve, reject) => {
    passport.authenticate('jwt', { session: false }, verifyCallback(req, resolve, reject, requiredRights))(req, res, next);
  })
    .then(() => next())
    .catch((err) => next(err));
};

export default auth;
