import express from 'express';
import upload from '../../config/multer.config.js';
import fileUploadController from '../../controllers/fileUpload.controller.js';
import fileUploadValidation from '../../validations/fileUpload.validation.js';

const router = express.Router();

router.route('/').post(upload.single('file'), fileUploadValidation.isFileValid, fileUploadController.storeFile);

export default router;
