const passport = require('passport');

const verifyCallback = (req, resolve) => async (err, user, info) => {
  req.user = user;
  resolve();
};

const ignoreAuth = () => async (req, res, next) => {
  return new Promise((resolve) => {
    passport.authenticate('jwt', { session: false }, verifyCallback(req, resolve))(req, res, next);
  })
    .then(() => next())
    .catch((err) => next(err));
};

module.exports = ignoreAuth;
