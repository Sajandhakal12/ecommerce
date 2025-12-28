const { status: httpStatus } = require('http-status');
const config = require('../config/config');
const authService = require('../services/auth.service');
const Email = require('../services/email.service');
const tokenService = require('../services/token.service');
const userService = require('../services/user.service');
const catchAsync = require('../utils/catchAsync');

const register = catchAsync(async (req, res) => {
  const user = await userService.createUser(req.body);
  const tokens = await tokenService.generateAuthTokens(user);
  res.status(httpStatus.CREATED).send({ user, tokens });
});

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.loginUserWithEmailAndPassword(email, password);

  const tokens = await tokenService.generateAuthTokens(user);
  res.cookie('access_token', tokens.access.token, {
    httpOnly: true,
    secure: config.env === 'production',
    expires: tokens.access.expires,
    sameSite: 'Lax',
  });
  res.send({ user, tokens });
});

const logout = catchAsync(async (req, res) => {
  await authService.logout(req.body.refreshToken);
  res.clearCookie('access_token');
  res.status(httpStatus.NO_CONTENT).send();
});

const refreshTokens = catchAsync(async (req, res) => {
  const tokens = await authService.refreshAuth(req.body.refreshToken);
  res.send({ ...tokens });
});

const forgotPassword = catchAsync(async (req, res) => {
  const { resetPasswordToken, user } = await tokenService.generateResetPasswordToken(req.body.email);
  await new Email(req.body.email).sendTemplate('forget-password', 'Forget Password', {
    appName: config.appName,
    resetLink: `${config.weblink}/reset-password/${resetPasswordToken}`,
    userName: user.name,
    userEmail: req.body.email,
  });
  res.status(httpStatus.NO_CONTENT).send();
});

const resetPassword = catchAsync(async (req, res) => {
  await authService.resetPassword(req.query.token, req.body.password);
  res.status(httpStatus.NO_CONTENT).send();
});

const sendVerificationEmail = catchAsync(async (req, res) => {
  const verifyEmailToken = await tokenService.generateVerifyEmailToken(req.user);
  if (req.user)
    await new Email(req.user.email).sendTemplate('verify-email', 'Verify Email', {
      appName: config.appName,
      verificationEmailUrl: `${config.weblink}/verify-email/${verifyEmailToken}`,
      userEmail: req.user.email,
    });
  res.status(httpStatus.NO_CONTENT).send();
});

const verifyEmail = catchAsync(async (req, res) => {
  await authService.verifyEmail(req.query.token);
  res.status(httpStatus.NO_CONTENT).send();
});

module.exports = {
  register,
  login,
  logout,
  refreshTokens,
  forgotPassword,
  resetPassword,
  sendVerificationEmail,
  verifyEmail,
};
