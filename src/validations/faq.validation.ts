
    const Joi = require("joi");
  
    const getFaqs = {
      query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
      }),
    };
  
    const createFaq = {
      body: Joi.object().keys({question:Joi.string().required(),answer:Joi.string().required()}),
    };
  
    const getFaq = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }), 
    };
  
    const updateFaq = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
      body: Joi.object()
        .keys(({question:Joi.string(),answer:Joi.string()}))
        .min(1),
    };
  
    const deleteFaq = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
    };
  
    export default {
      getFaqs,
      createFaq,
      getFaq,
      updateFaq,
      deleteFaq,
    };
    