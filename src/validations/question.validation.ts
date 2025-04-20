const Joi = require('joi');

const getQuestions = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
  }),
};

const createQuestion = {
  body: Joi.object().keys({
    question: Joi.string().required(),
    customer: Joi.number().required(),
    product: Joi.number().required(),
  }),
};

const getQuestion = {
  query: Joi.object().keys({
    customer: Joi.number(),
  }),
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateQuestion = {
  query: Joi.object().keys({
    customer: Joi.number(),
  }),
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({ question: Joi.string(), customer: Joi.number(), product: Joi.number(), answer: Joi.string() })
    .min(1),
};

const deleteQuestion = {
  query: Joi.object().keys({
    customer: Joi.number(),
  }),
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getQuestions,
  createQuestion,
  getQuestion,
  updateQuestion,
  deleteQuestion,
};
