
    const Joi = require("joi");
  
    const getReviews = {
      query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
      }),
    };
  
    const createReview = {
      body: Joi.object().keys({user:Joi.number().required(),product:Joi.number().required(),order:Joi.number(),images:Joi.array(),rating:Joi.number().required(),comment:Joi.string()}),
    };
  
    const getReview = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }), 
    };
  
    const updateReview = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
      body: Joi.object()
        .keys(({user:Joi.number(),product:Joi.number(),order:Joi.number(),images:Joi.array(),rating:Joi.number(),comment:Joi.string()}))
        .min(1),
    };
  
    const deleteReview = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
    };
  
    export default {
      getReviews,
      createReview,
      getReview,
      updateReview,
      deleteReview,
    };
    