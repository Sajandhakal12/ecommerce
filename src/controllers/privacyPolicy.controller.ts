import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import pick from '../utils/pick';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import privacyPolicyService from '../services/privacyPolicy.service';
import { ILike } from 'typeorm';
// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getPrivacyPolicys = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name', 'type']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  }
  if (filter.type === 'published') {
    filter.isPublished = true;
  } else if (filter.type === 'unpublished') {
    filter.isPublished = false;
  }
  delete filter.type;
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "privacyPolicy_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "privacyPolicy lists", cache:true});
  //   return;
  // }else{
  const result = await privacyPolicyService.getPrivacyPolicys(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'privacyPolicy lists' });
  // }
});

const createPrivacyPolicy = catchAsync(async (req: Request, res: Response) => {
  const privacyPolicy = await privacyPolicyService.createPrivacyPolicy({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("privacyPolicy_*");

  res.status(httpStatus.CREATED).send({ data: privacyPolicy, message: 'privacyPolicy created' });
});

const getPrivacyPolicy = catchAsync(async (req: Request, res: Response) => {
  const privacyPolicy = await privacyPolicyService.getPrivacyPolicyById(parseInt(req.params.id));
  if (!privacyPolicy) {
    throw new ApiError(httpStatus.NOT_FOUND, 'privacyPolicy not found!');
  }
  res.send({ data: privacyPolicy, message: 'privacyPolicy detail' });
});

const updatePrivacyPolicy = catchAsync(async (req: Request, res: Response) => {
  const privacyPolicy = await privacyPolicyService.updatePrivacyPolicyById(parseInt(req.params.id), {
    ...req.body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("privacyPolicy_*");
  res.send({ data: privacyPolicy, message: 'privacyPolicy updated' });
});

const deletePrivacyPolicy = catchAsync(async (req: Request, res: Response) => {
  await privacyPolicyService.deletePrivacyPolicyById(parseInt(req.params.id));
  // invalidate cache
  // await invalidateCache("privacyPolicy_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getPrivacyPolicys,
  createPrivacyPolicy,
  getPrivacyPolicy,
  updatePrivacyPolicy,
  deletePrivacyPolicy,
};
