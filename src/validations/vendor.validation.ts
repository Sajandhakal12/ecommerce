
    const Joi = require("joi");
  
    const getVendors = {
      query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
      }),
    };
  
    const createVendor = {
      body: Joi.object().keys({name:Joi.string().required(),slug:Joi.string().required(),description:Joi.string(),logo:Joi.string(),cover_image:Joi.string(),owner:Joi.number().required()}),
    };
  
    const getVendor = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }), 
    };
  
    const updateVendor = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
      body: Joi.object()
        .keys(({name:Joi.string(),slug:Joi.string(),description:Joi.string(),logo:Joi.string(),cover_image:Joi.string(),owner:Joi.number()}))
        .min(1),
    };
  
    const deleteVendor = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
    };
  
    export default {
      getVendors,
      createVendor,
      getVendor,
      updateVendor,
      deleteVendor,
    };
    