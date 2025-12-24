const Joi = require('joi');

const getFaqs = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
  }),
};

const createFaq = {
  body: Joi.object().keys({
    question: Joi.string().required(),
    answer: Joi.string().required(),
    isPublished: Joi.boolean(),
  }),
};

const getFaq = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateFaq = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({ question: Joi.string(), answer: Joi.string(), isPublished: Joi.boolean() }).min(1),
};

const deleteFaq = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

module.exports = {
  getFaqs,
  createFaq,
  getFaq,
  updateFaq,
  deleteFaq,
};
