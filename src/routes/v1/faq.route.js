const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const faqValidation = require('../../validations/faq.validation');
const faqController = require('../../controllers/faq.controller');

const router = express.Router();

router
  .route('/')
  .get(auth('getAll:faq'), validate(faqValidation.getFaqs), faqController.getFaqs)
  .post(
    auth('create:faq'),
    validate(faqValidation.createFaq),
    faqController.createFaq
  );

router
  .route('/:id')
  .get(auth('get:faq'), validate(faqValidation.getFaq), faqController.getFaq)
  .patch(
    auth('update:faq'),
    validate(faqValidation.updateFaq),
    faqController.updateFaq
  )
  .delete(
    auth('delete:faq'),
    validate(faqValidation.deleteFaq),
    faqController.deleteFaq
  );

module.exports = router;
