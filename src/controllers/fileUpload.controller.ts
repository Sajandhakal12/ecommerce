import { Request, Response } from 'express';

import catchAsync from '../utils/catchAsync';

/*
  store Task
*/
const storeFile = catchAsync(async (req: Request, res: Response) => {
  const { file } = req;
  if (file) {
    res.send({
      data: `${req.protocol}://${req.hostname}/api/${file.path}`,
    });
  } else {
    res.send({});
  }
});

export default {
  storeFile,
};
