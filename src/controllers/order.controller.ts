import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import pick from '../utils/pick';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import orderService from '../services/order.service';
import { ILike } from 'typeorm';
// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getOrders = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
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
  if (body.products?.length) {
    body.products = body.products.map((id: number) => ({ id }));
  }
  const order = await orderService.createOrder({
    ...body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("order_*");

  res.status(httpStatus.CREATED).send({ data: order, message: 'order created' });
});

const getOrder = catchAsync(async (req: Request, res: Response) => {
  const order = await orderService.getOrderById(parseInt(req.params.id));
  if (!order) {
    throw new ApiError(httpStatus.NOT_FOUND, 'order not found!');
  }
  res.send({ data: order, message: 'order detail' });
});

const updateOrder = catchAsync(async (req: Request, res: Response) => {
  const order = await orderService.updateOrderById(parseInt(req.params.id), {
    ...req.body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("order_*");
  res.send({ data: order, message: 'order updated' });
});

const deleteOrder = catchAsync(async (req: Request, res: Response) => {
  await orderService.deleteOrderById(parseInt(req.params.id));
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
