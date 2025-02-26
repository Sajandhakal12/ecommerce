const Joi = require('joi');

const getMenus = {
  query: Joi.object().keys({
    sortBy: Joi.string().default('order:ASC'),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
    parent: Joi.boolean().default(false),
  }),
};

const createMenu = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    link: Joi.string().required(),
    parent: Joi.number(),
    children: Joi.array(),
    order: Joi.number(),
    products: Joi.array().items(Joi.number()),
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
      link: Joi.string(),
      parent: Joi.number(),
      children: Joi.array(),
      order: Joi.number(),
      products: Joi.array().items(Joi.number()),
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
