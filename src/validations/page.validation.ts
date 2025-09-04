const Joi = require('joi');

const getPages = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
    name: Joi.string().allow(''),
  }),
};

const createPage = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    content: Joi.string().required(),
    slug: Joi.string().required(),
  }),
};

const getPage = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const getPageBySlug = {
  params: Joi.object().keys({
    slug: Joi.string().required(),
  }),
};

const updatePage = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({ title: Joi.string(), content: Joi.string(), slug: Joi.string() }).min(1),
};

const deletePage = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getPages,
  createPage,
  getPage,
  updatePage,
  deletePage,
  getPageBySlug,
};
