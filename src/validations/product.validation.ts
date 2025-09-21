import Joi from 'joi';

const getProducts = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer().default(10),
    page: Joi.number().integer().default(1),
    type: Joi.string().valid('all', 'published', 'unpublished'),
    name: Joi.string().allow(''),
    category: Joi.string(),
    brand: Joi.string(),
    maxPrice: Joi.number(),
    minPrice: Joi.number(),
    variation: Joi.string(),
    status: Joi.string(),
  }),
};

const createProduct = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    price: Joi.number().required(),
    salePrice: Joi.number().required(),
    description: Joi.array().items(Joi.object({ title: Joi.string(), content: Joi.string() })),
    quantity: Joi.number().required(),
    slug: Joi.string().required(),
    sku: Joi.string(),
    brand: Joi.number().allow(null),
    category: Joi.array().items(Joi.number()),
    variation: Joi.array().required(),
    variationQuantity: Joi.array().required(),
    specifications: Joi.array(),
    relatedProducts: Joi.array().items(Joi.number()),
    isEMIAvailable: Joi.boolean(),
    gallery: Joi.array(),
    image: Joi.string(),
    height: Joi.number(),
    width: Joi.number(),
    length: Joi.number(),
    unit: Joi.string().allow(''),
    weight: Joi.number(),
    weight_unit: Joi.string().allow(''),
    isPublished: Joi.boolean(),
    status: Joi.string(),
  }),
};

const getProduct = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  query: Joi.object().keys({
    user: Joi.number(),
  }),
};

const updateProduct = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object()
    .keys({
      name: Joi.string(),
      price: Joi.number(),
      salePrice: Joi.number(),
      description: Joi.array().items(Joi.object({ title: Joi.string(), content: Joi.string() })),
      quantity: Joi.number(),
      slug: Joi.string(),
      sku: Joi.string(),
      brand: Joi.number().allow(null),
      category: Joi.array().items(Joi.number()),
      variation: Joi.array(),
      variationQuantity: Joi.array(),
      specifications: Joi.array(),
      relatedProducts: Joi.array().items(Joi.number()),
      isEMIAvailable: Joi.boolean(),
      gallery: Joi.array(),
      image: Joi.string(),
      height: Joi.number(),
      width: Joi.number(),
      length: Joi.number(),
      unit: Joi.string().allow(''),
      weight: Joi.number(),
      weight_unit: Joi.string().allow(''),
      isPublished: Joi.boolean(),
      status: Joi.string(),
    })
    .min(1),
};

const deleteProduct = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
};

export default {
  getProducts,
  createProduct,
  getProduct,
  updateProduct,
  deleteProduct,
};
