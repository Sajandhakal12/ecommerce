const Joi = require('joi');

const getCarts = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    user: Joi.number(),
  }),
};

const createCart = {
  body: Joi.object().keys({
    user: Joi.number().required(),
    product: Joi.number().required(),
    quantity: Joi.number().required(),
    variation: Joi.object(),
  }),
};

const getCart = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const deleteCart = {
  query: Joi.object().keys({
    user: Joi.number(),
  }),
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getCarts,
  createCart,
  getCart,
  deleteCart,
};
