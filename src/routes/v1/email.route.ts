import express from 'express';
import validate from '../../middlewares/validate';

import Joi from 'joi';
import Email from '../../services/email.service';
import configService from '../../services/config.service';

const sendContactEmail = {
  query: Joi.object().keys({
    name: Joi.string().required(),
    email: Joi.string().required(),
    message: Joi.string().required(),
    subject: Joi.string().allow(''),
  }),
};

const router = express.Router();

router.route('/').post(validate(sendContactEmail), async (req, res, next) => {
  const config = await configService.getConfig();
  await new Email(config.email).prepareSend('contact-us', req.body.subject || 'Message Recieved', { ...req.body });
  res.send({ message: 'Email sent successfully!' });
});

export default router;
