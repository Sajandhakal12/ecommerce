import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import config from '../config/config';
import authService from '../services/auth.service';
import Email from '../services/email.service';
import tokenService from '../services/token.service';
import userService from '../services/user.service';
import catchAsync from '../utils/catchAsync';

const register = catchAsync(async (req: Request, res: Response) => {
  const user = await userService.createUser(req.body);
  const tokens = await tokenService.generateAuthTokens(user);
  res.status(httpStatus.CREATED).send({ user, tokens });
});

const login = catchAsync(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await authService.loginUserWithEmailAndPassword(email, password);
  const tokens = await tokenService.generateAuthTokens(user);
  res.send({ user, tokens });
});

const logout = catchAsync(async (req: Request, res: Response) => {
  await authService.logout(req.body.refreshToken);
  res.status(httpStatus.NO_CONTENT).send();
});

const refreshTokens = catchAsync(async (req: Request, res: Response) => {
  const tokens = await authService.refreshAuth(req.body.refreshToken);
  res.send({ ...tokens });
});

const forgotPassword = catchAsync(async (req: Request, res: Response) => {
  const { resetPasswordToken, user }: any = await tokenService.generateResetPasswordToken(req.body.email);
  await new Email(req.body.email).prepareSend('forget-password', 'Forget Password', {
    appName: config.appName,
    resetLink: `${config.weblink}/reset-password/${resetPasswordToken}`,
    userName: user.name,
    userEmail: req.body.email,
  });
  res.status(httpStatus.NO_CONTENT).send();
});

const resetPassword = catchAsync(async (req: Request, res: Response) => {
  await authService.resetPassword(req.query.token as string, req.body.password);
  res.status(httpStatus.NO_CONTENT).send();
});

const sendVerificationEmail = catchAsync(async (req: Request, res: Response) => {
  const verifyEmailToken = await tokenService.generateVerifyEmailToken(req.user);
  if (req.user)
    await new Email(req.user.email).prepareSend('verify-email', 'Verify Email', {
      appName: config.appName,
      verificationEmailUrl: `${config.weblink}/verify-email/${verifyEmailToken}`,
      userEmail: req.user.email,
    });
  res.status(httpStatus.NO_CONTENT).send();
});

const verifyEmail = catchAsync(async (req: Request, res: Response) => {
  await authService.verifyEmail(req.query.token as string);
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  register,
  login,
  logout,
  refreshTokens,
  forgotPassword,
  resetPassword,
  sendVerificationEmail,
  verifyEmail,
};
