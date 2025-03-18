const Joi = require('joi');

const getBlogs = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
    title: Joi.string().allow(''),
  }),
};

const createBlog = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    content: Joi.string().required(),
    author: Joi.string().required(),
    image: Joi.string(),
    metaTitle: Joi.string(),
    metaDescription: Joi.string(),
    metaKeywords: Joi.array(),
    slug: Joi.string(),
    isPublished: Joi.boolean(),
  }),
};

const getBlog = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateBlog = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      title: Joi.string(),
      content: Joi.string(),
      author: Joi.string(),
      image: Joi.string(),
      metaTitle: Joi.string(),
      metaDescription: Joi.string(),
      metaKeywords: Joi.array(),
      slug: Joi.string(),
      isPublished: Joi.boolean(),
    })
    .min(1),
};

const deleteBlog = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getBlogs,
  createBlog,
  getBlog,
  updateBlog,
  deleteBlog,
};
