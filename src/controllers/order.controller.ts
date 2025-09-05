import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import pick from '../utils/pick';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import orderService from '../services/order.service';
import { ILike } from 'typeorm';
import Email from '../services/email.service';
import configService from '../services/config.service';
import config from '../config/config';

// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getOrders = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name', 'customer']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  }
  if (filter.customer) {
    filter.customer = { id: filter.customer };
  }
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "order_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "order lists", cache:true});
  //   return;
  // }else{
  const result = await orderService.getOrders(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'order lists' });
  // }
});

const createOrder = catchAsync(async (req: Request, res: Response) => {
  const body = {
    ...req.body,
  };
  const order = await orderService.createOrder({
    ...body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("order_*");

  const configData = await configService.getConfig();

  await new Email(configData.salesEmail).prepareSend('order-sales', 'Order Created', {
    appName: config.appName,
    order,
  });

  await new Email(req.user.email).prepareSend('order-purchase', 'Order Created', {
    appName: config.appName,
    order,
  });

  res.status(httpStatus.CREATED).send({ data: order, message: 'order created' });
});

const getOrder = catchAsync(async (req: Request, res: Response) => {
  const order = await orderService.getOrderById(parseInt(req.params.id), req.query.customer as any);
  if (!order) {
    throw new ApiError(httpStatus.NOT_FOUND, 'order not found!');
  }
  res.send({ data: order, message: 'order detail' });
});

const updateOrder = catchAsync(async (req: Request, res: Response) => {
  const order = await orderService.updateOrderById(
    parseInt(req.params.id),
    {
      ...req.body,
      updatedBy: req.user.id,
    },
    req.query.customer as any,
  );
  const configData = await configService.getConfig();

  await new Email(configData.salesEmail).prepareSend('order-sales', 'Order Update', {
    appName: config.appName,
    order,
  });

  await new Email(req.user.email).prepareSend('order-purchase', 'Order Update', {
    appName: config.appName,
    order,
  });
  // invalidate cache
  // await invalidateCache("order_*");
  res.send({ data: order, message: 'order updated' });
});

const deleteOrder = catchAsync(async (req: Request, res: Response) => {
  await orderService.deleteOrderById(parseInt(req.params.id), req.query.customer as any);
  // invalidate cache
  // await invalidateCache("order_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getOrders,
  createOrder,
  getOrder,
  updateOrder,
  deleteOrder,
};
