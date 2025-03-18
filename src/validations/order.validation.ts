const Joi = require('joi');

const getOrders = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
  }),
};

const createOrder = {
  body: Joi.object().keys({
    customer: Joi.number().required(),
    paymentStatus: Joi.string().required(),
    amount: Joi.number().required(),
    paidTotal: Joi.number().required(),
    paymentGateway: Joi.string().required(),
    coupon: Joi.number(),
    shop: Joi.number(),
    discount: Joi.number(),
    deliveryFee: Joi.number(),
    products: Joi.array(),
    billingAddress: Joi.string(),
    orderStatus: Joi.string(),
  }),
};

const getOrder = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateOrder = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      customer: Joi.number(),
      paymentStatus: Joi.string(),
      amount: Joi.number(),
      paidTotal: Joi.number(),
      paymentGateway: Joi.string(),
      coupon: Joi.number(),
      shop: Joi.number(),
      discount: Joi.number(),
      deliveryFee: Joi.number(),
      products: Joi.array(),
      billingAddress: Joi.string(),
      orderStatus: Joi.string(),
    })
    .min(1),
};

const deleteOrder = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getOrders,
  createOrder,
  getOrder,
  updateOrder,
  deleteOrder,
};
