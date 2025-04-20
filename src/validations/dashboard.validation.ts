const Joi = require('joi');

const getDashboard = {
  query: Joi.object().keys({}),
};

export default {
  getDashboard,
};
