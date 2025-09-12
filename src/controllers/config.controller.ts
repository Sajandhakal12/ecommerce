import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import configService from '../services/config.service';
import catchAsync from '../utils/catchAsync';

const createConfig = catchAsync(async (req: Request, res: Response) => {
  const config = await configService.createConfig({
    ...req.body,
    createdBy: req.user.id,
  });

  res.status(httpStatus.CREATED).send({ data: config, message: 'config created' });
});

const getConfig = catchAsync(async (req: Request, res: Response) => {
  const config = await configService.getConfig();
  if (!config) {
    res.send({ data: {}, message: 'config detail' });
  }
  res.send({ data: config, message: 'config detail' });
});

export default {
  createConfig,
  getConfig,
};
