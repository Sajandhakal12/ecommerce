const Joi = require('joi');

const createConfig = {
  body: Joi.object().keys({
    copyrightText: Joi.string(),
    logoUrl: Joi.string(),
    phoneNumber: Joi.string(),
    email: Joi.string(),
    socialMediaLinks: Joi.array().items(
      Joi.object({
        name: Joi.string(),
        url: Joi.string(),
        icon: Joi.string(),
      }),
    ),
    quickLinks: Joi.array().items(
      Joi.object({
        name: Joi.string().required(),
        lists: Joi.array()
          .items(
            Joi.object({
              label: Joi.string().required(),
              url: Joi.string().uri().required(),
            }),
          )
          .required(),
      }),
    ),
    heroSection: Joi.array().items(
      Joi.object({
        backgroundImage: Joi.string(),
        image: Joi.string(),
        title: Joi.string(),
        subTitle: Joi.string(),
        link: Joi.string(),
        buttonText: Joi.string(),
      }),
    ),
  }),
};

export default {
  createConfig,
};
