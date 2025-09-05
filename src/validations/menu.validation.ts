const Joi = require('joi');

const getMenus = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    parent: Joi.boolean().default(false),
    type: Joi.string().valid('all', 'published', 'unpublished'),
    title: Joi.string().allow(''),
  }),
};

const createMenu = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    link: Joi.string().allow(''),
    parent: Joi.number().allow(null),
    order: Joi.number(),
    products: Joi.array().items(Joi.number()),
    isPublished: Joi.boolean(),
    type: Joi.string().allow(''),
    collections: Joi.array().items(Joi.number()),
    categories: Joi.array().items(Joi.number()),
  }),
};

const getMenu = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateMenu = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      title: Joi.string(),
      link: Joi.string().allow(''),
      parent: Joi.number().allow(null),
      order: Joi.number(),
      products: Joi.array().items(Joi.number()),
      isPublished: Joi.boolean(),
      type: Joi.string().allow(''),
      collections: Joi.array().items(Joi.number()),
      categories: Joi.array().items(Joi.number()),
    })
    .min(1),
};

const deleteMenu = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getMenus,
  createMenu,
  getMenu,
  updateMenu,
  deleteMenu,
};
