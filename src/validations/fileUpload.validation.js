const { status: httpStatus } = require('http-status');
const catchAsync = require('../utils/catchAsync');

const isFileValid = catchAsync(async (req, res, next) => {
  if (req.file) {
    return next();
  }
  return res.status(httpStatus.FORBIDDEN).json({ message: 'File is required!' });
});

module.exports = {
  isFileValid,
};
