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
  }),
};

const getCart = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateCart = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({ user: Joi.number() }).min(1),
};

const deleteCart = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getCarts,
  createCart,
  getCart,
  updateCart,
  deleteCart,
};
