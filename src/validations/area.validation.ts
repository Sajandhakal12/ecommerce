const Joi = require('joi');

const getAreas = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
    name: Joi.string().allow(''),
  }),
};

const createArea = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    deliveryFee: Joi.number().required(),
    city: Joi.number().required(),
  }),
};

const getArea = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateArea = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({ name: Joi.string(), deliveryFee: Joi.number(), city: Joi.number() }).min(1),
};

const deleteArea = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getAreas,
  createArea,
  getArea,
  updateArea,
  deleteArea,
};
