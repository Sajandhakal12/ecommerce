const multer = require('multer');

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const originalName = file.originalname;

    const sanitizedName = originalName.replace(/\s+/g, '_');

    const cleanName = sanitizedName.replace(/[^a-zA-Z0-9._-]/g, '');

    const uniqueName = `${Date.now()}_${cleanName}`;

    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
});

module.exports = upload;
