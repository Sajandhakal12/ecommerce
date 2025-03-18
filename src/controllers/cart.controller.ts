import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import pick from '../utils/pick';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import cartService from '../services/cart.service';
import { ILike } from 'typeorm';
// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getCarts = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name', 'user']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  }
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "cart_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "cart lists", cache:true});
  //   return;
  // }else{
  const result = await cartService.getCarts(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'cart lists' });
  // }
});

const createCart = catchAsync(async (req: Request, res: Response) => {
  const cart = await cartService.createCart({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("cart_*");

  res.status(httpStatus.CREATED).send({ data: cart, message: 'cart created' });
});

const getCart = catchAsync(async (req: Request, res: Response) => {
  const cart = await cartService.getCartById(parseInt(req.params.id));
  if (!cart) {
    throw new ApiError(httpStatus.NOT_FOUND, 'cart not found!');
  }
  res.send({ data: cart, message: 'cart detail' });
});

const deleteCart = catchAsync(async (req: Request, res: Response) => {
  await cartService.deleteCartById(parseInt(req.params.id));
  // invalidate cache
  // await invalidateCache("cart_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getCarts,
  createCart,
  getCart,
  deleteCart,
};
