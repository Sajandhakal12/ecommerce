import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import { ILike } from 'typeorm';
import couponService from '../services/coupon.service';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import pick from '../utils/pick';

// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getCoupons = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  } else delete filter.name;

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "coupon_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "coupon lists", cache:true});
  //   return;
  // }else{
  const result = await couponService.getCoupons(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'coupon lists' });
  // }
});

const createCoupon = catchAsync(async (req: Request, res: Response) => {
  const coupon = await couponService.createCoupon({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("coupon_*");

  res.status(httpStatus.CREATED).send({ data: coupon, message: 'coupon created' });
});

const getCoupon = catchAsync(async (req: Request, res: Response) => {
  const coupon = await couponService.getCouponById(parseInt(req.params.id));
  if (!coupon) {
    throw new ApiError(httpStatus.NOT_FOUND, 'coupon not found!');
  }
  res.send({ data: coupon, message: 'coupon detail' });
});

const statusCheck = catchAsync(async (req: Request, res: Response) => {
  const coupon = await couponService.getCouponByCode(req.query.code as string, req.user.id as number);
  if (!coupon) {
    throw new ApiError(httpStatus.NOT_FOUND, 'coupon not found!');
  }
  res.send({ data: coupon, message: 'coupon detail' });
});

const updateCoupon = catchAsync(async (req: Request, res: Response) => {
  const coupon = await couponService.updateCouponById(parseInt(req.params.id), {
    ...req.body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("coupon_*");
  res.send({ data: coupon, message: 'coupon updated' });
});

const deleteCoupon = catchAsync(async (req: Request, res: Response) => {
  await couponService.deleteCouponById(parseInt(req.params.id));
  // invalidate cache
  // await invalidateCache("coupon_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getCoupons,
  createCoupon,
  getCoupon,
  updateCoupon,
  deleteCoupon,
  statusCheck,
};
