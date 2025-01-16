
    const Joi = require("joi");
  
    const getBrands = {
      query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
      }),
    };
  
    const createBrand = {
      body: Joi.object().keys({name:Joi.string().required(),description:Joi.string(),image:Joi.string(),cover_image:Joi.string()}),
    };
  
    const getBrand = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }), 
    };
  
    const updateBrand = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
      body: Joi.object()
        .keys(({name:Joi.string(),description:Joi.string(),image:Joi.string(),cover_image:Joi.string()}))
        .min(1),
    };
  
    const deleteBrand = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
    };
  
    export default {
      getBrands,
      createBrand,
      getBrand,
      updateBrand,
      deleteBrand,
    };
    