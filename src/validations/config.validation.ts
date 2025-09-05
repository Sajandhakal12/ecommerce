import { add } from 'winston';

const Joi = require('joi');

const createConfig = {
  body: Joi.object().keys({
    copyrightText: Joi.string().allow(''),
    logoUrl: Joi.string().allow(''),
    phoneNumber: Joi.string().allow(''),
    email: Joi.string().allow(''),
    salesEmail: Joi.string().allow(''),
    whatsapp: Joi.string().allow(''),
    latitude: Joi.number().allow(null),
    longitude: Joi.number().allow(null),
    address: Joi.string().allow(''),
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
              url: Joi.string().required(),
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
