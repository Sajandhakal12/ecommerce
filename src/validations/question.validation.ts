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
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateQuestion = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({ question: Joi.string(), customer: Joi.number(), product: Joi.number() }).min(1),
};

const deleteQuestion = {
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
