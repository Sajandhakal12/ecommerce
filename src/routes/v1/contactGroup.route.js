const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const contactGroupValidation = require('../../validations/contactGroup.validation');
const contactGroupController = require('../../controllers/contactGroup.controller');

const router = express.Router();

router
  .route('/')
  .get(auth('getAll:contactGroup'), validate(contactGroupValidation.getContactGroups), contactGroupController.getContactGroups)
  .post(
    auth('create:contactGroup'),
    validate(contactGroupValidation.createContactGroup),
    contactGroupController.createContactGroup
  );

router
  .route('/:id')
  .get(auth('get:contactGroup'), validate(contactGroupValidation.getContactGroup), contactGroupController.getContactGroup)
  .patch(
    auth('update:contactGroup'),
    validate(contactGroupValidation.updateContactGroup),
    contactGroupController.updateContactGroup
  )
  .delete(
    auth('delete:contactGroup'),
    validate(contactGroupValidation.deleteContactGroup),
    contactGroupController.deleteContactGroup
  );

module.exports = router;
