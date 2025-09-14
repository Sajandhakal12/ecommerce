"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.configs = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const joi_1 = __importDefault(require("joi"));
const path_1 = __importDefault(require("path"));
const env = process.env.NODE_ENV || 'development';
if (env === 'development') {
    dotenv_1.default.config({ path: path_1.default.join(__dirname, '../../.env.development') });
}
else if (env === 'dev')
    dotenv_1.default.config({ path: path_1.default.join(__dirname, '../../.env') });
else
    dotenv_1.default.config({ path: path_1.default.join(__dirname, '../../.env.production') });
const envVarsSchema = joi_1.default.object()
    .keys({
    NODE_ENV: joi_1.default.string().valid('production', 'development', 'test', 'dev').required(),
    PORT: joi_1.default.number().default(3000),
    DB_USERNAME: joi_1.default.string().required().description('DB username'),
    DB_PASSWORD: joi_1.default.string().allow('').allow(null).description('DB password'),
    DB_HOST: joi_1.default.string().required().description('DB host'),
    DB_PORT: joi_1.default.string().required().description('DB port'),
    DB_NAME: joi_1.default.string().required().description('DB name'),
    JWT_SECRET: joi_1.default.string().required().description('JWT secret key'),
    JWT_ACCESS_EXPIRATION_MINUTES: joi_1.default.number().default(30).description('minutes after which access tokens expire'),
    JWT_REFRESH_EXPIRATION_DAYS: joi_1.default.number().default(30).description('days after which refresh tokens expire'),
    JWT_RESET_PASSWORD_EXPIRATION_MINUTES: joi_1.default.number()
        .default(10)
        .description('minutes after which reset password token expires'),
    JWT_VERIFY_EMAIL_EXPIRATION_MINUTES: joi_1.default.number()
        .default(10)
        .description('minutes after which verify email token expires'),
    EMAIL_USER: joi_1.default.string().description('username for email server'),
    EMAIL_PASS: joi_1.default.string().description('password for email server'),
    WEB_LINK: joi_1.default.string().description('web link'),
    APP_NAME: joi_1.default.string().description('app name'),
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
exports.configs = configs;
exports.default = configs;
//# sourceMappingURL=config.js.map