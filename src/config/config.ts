import dotenv from 'dotenv';
import Joi from 'joi';
import path from 'path';

const env = process.env.NODE_ENV || 'development';

if (env === 'development') {
  dotenv.config({ path: path.join(__dirname, '../../.env.development') });
} else if (env === 'dev') dotenv.config({ path: path.join(__dirname, '../../.env') });
else dotenv.config({ path: path.join(__dirname, '../../.env.production') });

const envVarsSchema = Joi.object()
  .keys({
    NODE_ENV: Joi.string().valid('production', 'development', 'test', 'dev').required(),
    PORT: Joi.number().default(3000),
    DB_USERNAME: Joi.string().required().description('DB username'),
    DB_PASSWORD: Joi.string().allow('').allow(null).description('DB password'),
    DB_HOST: Joi.string().required().description('DB host'),
    DB_PORT: Joi.string().required().description('DB port'),
    DB_NAME: Joi.string().required().description('DB name'),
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
    host: envVars.DB_HOST,
    port: envVars.DB_PORT,
    username: envVars.DB_USERNAME,
    password: envVars.DB_PASSWORD,
    database: envVars.DB_NAME,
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
};

export default configs;

export { configs };
