import { OrderStatusType, PaymentGatewayType } from '../interfaces';

const Joi = require('joi');

const getOrders = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    customer: Joi.number(),
  }),
};

const createOrder = {
  body: Joi.object().keys({
    customer: Joi.number().required(), // Assuming customer is stored as a user ID
    // amount: Joi.number().positive().required(),
    // paidTotal: Joi.number().positive().required(),
    paymentId: Joi.string().optional().allow(null),
    paymentGateway: Joi.string()
      .valid(...Object.values(PaymentGatewayType))
      .required(),
    coupon: Joi.number().optional().allow(null),
    shop: Joi.number().optional().allow(null),
    discount: Joi.number().min(0).optional().allow(null),
    deliveryFee: Joi.number().min(0).optional().allow(null),
    orderItems: Joi.array()
      .items(
        Joi.object({
          product: Joi.number().required(),
          quantity: Joi.number().min(1).required(),
          variation: Joi.object().optional(), // If product variations exist
        }),
      )
      .min(1)
      .required(),
    billingAddress: Joi.string().optional().allow(null),
    orderStatus: Joi.string().valid(...Object.values(OrderStatusType)),
    fullName: Joi.string().allow(''),
    region: Joi.string().allow(''),
    phone: Joi.string().allow(''),
    city: Joi.string().allow(''),
    buildingNo: Joi.string().allow(''),
    area: Joi.string().allow(''),
    colony: Joi.string().allow(''),
    email: Joi.string().allow(''),
  }),
};

const getOrder = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

const updateOrder = {
  query: Joi.object().keys({
    customer: Joi.number().required(),
  }),
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      customer: Joi.number().required(),
      amount: Joi.number().positive().required(),
      paidTotal: Joi.number().required(),
      paymentId: Joi.string().optional().allow(null),
      paymentGateway: Joi.string().valid('CASH_ON_DELIVERY', 'CREDIT_CARD', 'PAYPAL').required(),
      coupon: Joi.number().optional().allow(null),
      shop: Joi.number().optional().allow(null),
      discount: Joi.number().min(0).optional().allow(null),
      deliveryFee: Joi.number().min(0).optional().allow(null),
      products: Joi.array()
        .items(
          Joi.object({
            product: Joi.number().required(),
            quantity: Joi.number().min(1).required(),
            variation: Joi.object().optional(),
          }),
        )
        .min(1)
        .required(),
      billingAddress: Joi.string().optional().allow(null),
      orderStatus: Joi.string().required(),
      fullName: Joi.string().allow(''),
      region: Joi.string().allow(''),
      phone: Joi.string().allow(''),
      city: Joi.string().allow(''),
      buildingNo: Joi.string().allow(''),
      area: Joi.string().allow(''),
      colony: Joi.string().allow(''),
      email: Joi.string().allow(''),
    })
    .min(1),
};

const changeStatus = {
  query: Joi.object().keys({
    customer: Joi.number().required(),
  }),
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      orderStatus: Joi.string().required(),
      paidTotal: Joi.number().allow(null),
      remark: Joi.string().allow(''),
      vendor: Joi.number().allow(null),
      deliveryName: Joi.string().allow(''),
      deliveryManPhone: Joi.string().allow(''),
    })
    .min(1),
};

const deleteOrder = {
  query: Joi.object().keys({
    customer: Joi.number().required(),
  }),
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
  changeStatus,
};
