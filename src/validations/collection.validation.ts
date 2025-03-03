const Joi = require('joi');

const getCollections = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
    type: Joi.string().valid('all', 'published', 'unpublished'),
  }),
};

const createCollection = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    description: Joi.string(),
    order: Joi.number(),
    image: Joi.string(),
    products: Joi.array(),
    isPublished: Joi.boolean(),
  }),
};

const getCollection = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateCollection = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      name: Joi.string(),
      description: Joi.string(),
      order: Joi.number(),
      image: Joi.string(),
      products: Joi.array(),
      isPublished: Joi.boolean(),
    })
    .min(1),
};

const deleteCollection = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getCollections,
  createCollection,
  getCollection,
  updateCollection,
  deleteCollection,
};
