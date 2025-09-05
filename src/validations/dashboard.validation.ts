import Joi from 'joi';

const getDashboard = {
  query: Joi.object().keys({}),
};

export default {
  getDashboard,
};
