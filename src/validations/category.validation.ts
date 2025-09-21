import Joi from 'joi';

const getCategorys = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
    name: Joi.string().allow(''),
  }),
};

const createCategory = {
  body: Joi.object().keys({
    image: Joi.string().required(),
    name: Joi.string().required(),
    slug: Joi.string().required(),
    details: Joi.string().required(),
    iconName: Joi.string().required(),
    type: Joi.string().required(),
    parentCategory: Joi.number().allow(null),
    isPublished: Joi.boolean(),
    brands: Joi.array().items(Joi.number()),
  }),
};

const getCategory = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateCategory = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      image: Joi.string(),
      name: Joi.string(),
      slug: Joi.string(),
      details: Joi.string(),
      iconName: Joi.string(),
      type: Joi.string(),
      parentCategory: Joi.number().allow(null),
      brands: Joi.array().items(Joi.number()),
      isPublished: Joi.boolean(),
    })
    .min(1),
};

const deleteCategory = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getCategorys,
  createCategory,
  getCategory,
  updateCategory,
  deleteCategory,
};
