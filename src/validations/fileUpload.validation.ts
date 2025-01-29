import { NextFunction, Request, Response } from 'express';

import { status as httpStatus } from 'http-status';
import catchAsync from 'src/utils/catchAsync';
// import { FILEFORMATS } from '../config/enum';

const isFileValid = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  if (req.file) {
    return next();

    // if (FILEFORMATS.IMAGE.includes(req.file.mimetype)) {
    //   if (req.file.size > 5 * 1024 * 1024) {
    //     return res.status(httpStatus.FORBIDDEN).json({ message: 'फाइल आकार नाघ्यो !' });
    //   }
    //   return next();
    // }
    // return res.status(httpStatus.FORBIDDEN).json({ message: 'अमान्य फाइल !' });
  }
  return res.status(httpStatus.FORBIDDEN).json({ message: 'File is required!' });
});

export default {
  isFileValid,
};
