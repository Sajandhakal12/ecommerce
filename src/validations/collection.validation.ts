const Joi = require('joi');

const getCollections = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
    name: Joi.string().allow(''),
    collectionType: Joi.string().allow(''),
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
    type: Joi.string().allow(''),
    subTitle: Joi.string().allow(''),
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
      type: Joi.string().allow(''),
      subTitle: Joi.string().allow(''),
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
