import express from 'express';
import fileUploadController from '../../controllers/fileUpload.controller';
import fileUploadValidation from '../../validations/fileUpload.validation';
import upload from '../../config/multer.config';

const router = express.Router();

router.route('/').post(upload.single('file'), fileUploadValidation.isFileValid, fileUploadController.storeFile);

export default router;
