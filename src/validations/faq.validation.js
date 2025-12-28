const Joi = require('joi');

const getFaqs = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
    name: Joi.string().allow(''),
  }),
};

const createFaq = {
  body: Joi.object().keys({
    question: Joi.string().required(),
    answer: Joi.string().required(),
    order: Joi.number()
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
  body: Joi.object().keys({
    question: Joi.string(),
    answer: Joi.string(),
    order: Joi.number()
  }).min(1),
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
