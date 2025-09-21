import Joi from 'joi';

const getBrands = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
    name: Joi.string().allow(''),
    categories: Joi.array().items(Joi.number()),
  }),
};

const createBrand = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    description: Joi.string(),
    image: Joi.string(),
    cover_image: Joi.string(),
    isPublished: Joi.boolean(),
  }),
};

const getBrand = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateBrand = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      name: Joi.string(),
      description: Joi.string(),
      image: Joi.string(),
      cover_image: Joi.string(),
      isPublished: Joi.boolean(),
    })
    .min(1),
};

const deleteBrand = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getBrands,
  createBrand,
  getBrand,
  updateBrand,
  deleteBrand,
};
