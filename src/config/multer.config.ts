import { Request } from 'express';
import multer from 'multer';

const storage = multer.diskStorage({
  destination(req: Request, file: Express.Multer.File, cb: Function) {
    cb(null, 'uploads/');
  },
  filename: (req: Request, file: Express.Multer.File, cb: Function) => {
    // Sanitize the filename to remove spaces and special characters
    const originalName = file.originalname;

    // Remove spaces and replace with underscores
    const sanitizedName = originalName.replace(/\s+/g, '_');

    // Remove special characters (keep only alphanumeric, dots, underscores, and hyphens)
    const cleanName = sanitizedName.replace(/[^a-zA-Z0-9._-]/g, '');

    // Create a unique filename with timestamp
    const uniqueName = `${Date.now()}_${cleanName}`;

    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default upload;
