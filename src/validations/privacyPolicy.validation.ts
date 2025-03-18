const Joi = require('joi');

const getPrivacyPolicys = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
  }),
};

const createPrivacyPolicy = {
  body: Joi.object().keys({ title: Joi.string().required(), content: Joi.string().required(), isPublished: Joi.boolean() }),
};

const getPrivacyPolicy = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updatePrivacyPolicy = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({ title: Joi.string(), content: Joi.string(), isPublished: Joi.boolean() }).min(1),
};

const deletePrivacyPolicy = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getPrivacyPolicys,
  createPrivacyPolicy,
  getPrivacyPolicy,
  updatePrivacyPolicy,
  deletePrivacyPolicy,
};
