const Joi = require('joi');

const getReviews = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
  }),
};

const createReview = {
  body: Joi.object().keys({
    user: Joi.number().required(),
    product: Joi.number().required(),
    order: Joi.number(),
    images: Joi.array(),
    rating: Joi.number().required(),
    comment: Joi.string(),
  }),
};

const getReview = {
  query: Joi.object().keys({
    user: Joi.number(),
  }),
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateReview = {
  query: Joi.object().keys({
    user: Joi.number(),
  }),
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      user: Joi.number(),
      product: Joi.number(),
      order: Joi.number(),
      images: Joi.array(),
      rating: Joi.number(),
      comment: Joi.string().allow(''),
    })
    .min(1),
};

const deleteReview = {
  query: Joi.object().keys({
    user: Joi.number(),
  }),
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getReviews,
  createReview,
  getReview,
  updateReview,
  deleteReview,
};
