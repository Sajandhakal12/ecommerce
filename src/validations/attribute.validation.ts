import { AttributeType } from '../interfaces';

import Joi from 'joi';

const getAttributes = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
    isFilterable: Joi.boolean(),
    name: Joi.string().allow(''),
    categories: Joi.array().items(Joi.number()),
  }),
};

const createAttribute = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    code: Joi.string().required(),
    type: Joi.string()
      .valid(...Object.values(AttributeType))
      .required(),
    options: Joi.array().required(),
    isRequired: Joi.boolean(),
    isFilterable: Joi.boolean(),
    isPublished: Joi.boolean(),
    hasPrice: Joi.boolean(),
    categories: Joi.array().items(Joi.number()),
  }),
};

const getAttribute = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateAttribute = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      name: Joi.string(),
      code: Joi.string(),
      type: Joi.string().valid(...Object.values(AttributeType)),
      options: Joi.array(),
      isRequired: Joi.boolean(),
      isFilterable: Joi.boolean(),
      isPublished: Joi.boolean(),
      hasPrice: Joi.boolean(),
      categories: Joi.array().items(Joi.number()),
    })
    .min(1),
};

const deleteAttribute = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getAttributes,
  createAttribute,
  getAttribute,
  updateAttribute,
  deleteAttribute,
};
