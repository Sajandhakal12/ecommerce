const Joi = require('joi');

const getCoupons = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
    name: Joi.string().allow(''),
  }),
};

const createCoupon = {
  body: Joi.object().keys({
    code: Joi.string().required(),
    discountAmount: Joi.number(),
    discountPercentage: Joi.number(),
    minPurchaseAmount: Joi.number(),
    maxPurchaseAmount: Joi.number(),
    maxUsage: Joi.number(),
    maxUsagePerUser: Joi.number(),
    activeFrom: Joi.string(),
    expiresAt: Joi.string(),
  }),
};

const getCoupon = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateCoupon = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      code: Joi.string(),
      discountAmount: Joi.number(),
      discountPercentage: Joi.number(),
      minPurchaseAmount: Joi.number(),
      maxPurchaseAmount: Joi.number(),
      maxUsage: Joi.number(),
      maxUsagePerUser: Joi.number(),
      activeFrom: Joi.string(),
      expiresAt: Joi.string(),
    })
    .min(1),
};

const deleteCoupon = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const statusCheck = {
  query: Joi.object().keys({
    code: Joi.string().required(),
  }),
};

export default {
  getCoupons,
  createCoupon,
  getCoupon,
  updateCoupon,
  deleteCoupon,
  statusCheck,
};
