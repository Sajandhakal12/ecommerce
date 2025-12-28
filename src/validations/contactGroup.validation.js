const Joi = require('joi');

const getContactGroups = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
    name: Joi.string().allow(''),
  }),
};

const createContactGroup = {
  body: Joi.object().keys({
    name: Joi.string().required()
  }),
};

const getContactGroup = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateContactGroup = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({
    name: Joi.string()
  }).min(1),
};

const deleteContactGroup = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

module.exports = {
  getContactGroups,
  createContactGroup,
  getContactGroup,
  updateContactGroup,
  deleteContactGroup,
};
