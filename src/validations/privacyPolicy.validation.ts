
    const Joi = require("joi");
  
    const getPrivacyPolicys = {
      query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
      }),
    };
  
    const createPrivacyPolicy = {
      body: Joi.object().keys({title:Joi.string().required(),content:Joi.string().required()}),
    };
  
    const getPrivacyPolicy = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }), 
    };
  
    const updatePrivacyPolicy = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
      body: Joi.object()
        .keys(({title:Joi.string(),content:Joi.string()}))
        .min(1),
    };
  
    const deletePrivacyPolicy = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
    };
  
    export default {
      getPrivacyPolicys,
      createPrivacyPolicy,
      getPrivacyPolicy,
      updatePrivacyPolicy,
      deletePrivacyPolicy,
    };
    