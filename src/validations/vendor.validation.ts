const Joi = require('joi');

const getVendors = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
    name: Joi.string().allow(''),
  }),
};

const createVendor = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    slug: Joi.string().required(),
    description: Joi.string(),
    logo: Joi.string(),
    cover_image: Joi.string(),
    owner: Joi.number().required(),
    isPublished: Joi.boolean(),
  }),
};

const getVendor = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateVendor = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      name: Joi.string(),
      slug: Joi.string(),
      description: Joi.string(),
      logo: Joi.string(),
      cover_image: Joi.string(),
      owner: Joi.number(),
      isPublished: Joi.boolean(),
    })
    .min(1),
};

const deleteVendor = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getVendors,
  createVendor,
  getVendor,
  updateVendor,
  deleteVendor,
};
