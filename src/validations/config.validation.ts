const Joi = require('joi');

const createConfig = {
  body: Joi.object().keys({
    copyrightText: Joi.string(),
    logoUrl: Joi.string(),
    phoneNumber: Joi.string(),
    email: Joi.string(),
    socialMediaLinks: Joi.array(),
    quickLinks: Joi.array(),
  }),
};

export default {
  createConfig,
};
