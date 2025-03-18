const Joi = require('joi');

const getTestimonials = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
    author: Joi.string().allow(''),
  }),
};

const createTestimonial = {
  body: Joi.object().keys({
    content: Joi.string().required(),
    author: Joi.string().required(),
    position: Joi.string(),
    company: Joi.string(),
    published: Joi.boolean(),
    image: Joi.string(),
    isPublished: Joi.boolean(),
  }),
};

const getTestimonial = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateTestimonial = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      content: Joi.string(),
      author: Joi.string(),
      position: Joi.string(),
      company: Joi.string(),
      published: Joi.boolean(),
      image: Joi.string(),
      isPublished: Joi.boolean(),
    })
    .min(1),
};

const deleteTestimonial = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getTestimonials,
  createTestimonial,
  getTestimonial,
  updateTestimonial,
  deleteTestimonial,
};
