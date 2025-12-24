const dotenv = require('dotenv');
const Joi = require('joi');
const path = require('path');

const env = process.env.NODE_ENV || 'development';

if (env === 'development') {
  dotenv.config({ path: path.join(__dirname, '../../.env.development') });
} else if (env === 'dev') dotenv.config({ path: path.join(__dirname, '../../.env') });
else dotenv.config({ path: path.join(__dirname, '../../.env.production') });

const envVarsSchema = Joi.object()
  .keys({
    NODE_ENV: Joi.string().valid('production', 'development', 'test', 'dev').required(),
    PORT: Joi.number().default(3000),
    DATABASE_URL: Joi.string().required().description('url to database'),
    JWT_SECRET: Joi.string().required().description('JWT secret key'),
    JWT_ACCESS_EXPIRATION_MINUTES: Joi.number().default(30).description('minutes after which access tokens expire'),
    JWT_REFRESH_EXPIRATION_DAYS: Joi.number().default(30).description('days after which refresh tokens expire'),
    JWT_RESET_PASSWORD_EXPIRATION_MINUTES: Joi.number()
      .default(10)
      .description('minutes after which reset password token expires'),
    JWT_VERIFY_EMAIL_EXPIRATION_MINUTES: Joi.number()
      .default(10)
      .description('minutes after which verify email token expires'),
    EMAIL_USER: Joi.string().description('username for email server'),
    EMAIL_PASS: Joi.string().description('password for email server'),
    WEB_LINK: Joi.string().description('web link'),
    APP_NAME: Joi.string().description('app name'),
    REDIS_URL: Joi.string().description('redis url'),
    SESSION_SECRET: Joi.string().description('session secret'),
    APP_KEY: Joi.string().description('app key'),
  })
  .unknown();

const { value: envVars, error } = envVarsSchema.prefs({ errors: { label: 'key' } }).validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const configs = {
  env: envVars.NODE_ENV,
  port: envVars.PORT,
  postgres: {
    url: envVars.DATABASE_URL,
  },
  jwt: {
    secret: envVars.JWT_SECRET,
    accessExpirationMinutes: envVars.JWT_ACCESS_EXPIRATION_MINUTES,
    refreshExpirationDays: envVars.JWT_REFRESH_EXPIRATION_DAYS,
    resetPasswordExpirationMinutes: envVars.JWT_RESET_PASSWORD_EXPIRATION_MINUTES,
    verifyEmailExpirationMinutes: envVars.JWT_VERIFY_EMAIL_EXPIRATION_MINUTES,
  },
  email: {
    smtp: {
      service: 'gmail',
      auth: {
        user: envVars.EMAIL_USER,
        pass: envVars.EMAIL_PASS,
      },
    },
    from: envVars.EMAIL_USER,
  },
  weblink: envVars.WEB_LINK,
  appName: envVars.APP_NAME,
  redis: {
    url: process.env.REDIS_URL,
  },
  session: {
    secret: envVars.SESSION_SECRET,
    appKey: envVars.APP_KEY,
  },
};

module.exports = configs;
