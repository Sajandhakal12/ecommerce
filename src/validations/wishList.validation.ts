
    const Joi = require("joi");
  
    const getWishLists = {
      query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
      }),
    };
  
    const createWishList = {
      body: Joi.object().keys({user:Joi.number().required(),product:Joi.number().required()}),
    };
  
    const getWishList = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }), 
    };
  
    const updateWishList = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
      body: Joi.object()
        .keys(({user:Joi.number(),product:Joi.number()}))
        .min(1),
    };
  
    const deleteWishList = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
    };
  
    export default {
      getWishLists,
      createWishList,
      getWishList,
      updateWishList,
      deleteWishList,
    };
    