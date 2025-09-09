import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import { ILike } from 'typeorm';
import areaService from '../services/area.service';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import pick from '../utils/pick';

// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getAreas = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  } else delete filter.name;

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "area_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "area lists", cache:true});
  //   return;
  // }else{
  const result = await areaService.getAreas(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'area lists' });
  // }
});

const createArea = catchAsync(async (req: Request, res: Response) => {
  const body = req.body;
  if (body.city) {
    body.city = body.city.map((id: number) => ({ id }));
  }
  const area = await areaService.createArea({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("area_*");

  res.status(httpStatus.CREATED).send({ data: area, message: 'area created' });
});

const getArea = catchAsync(async (req: Request, res: Response) => {
  const area = await areaService.getAreaById(parseInt(req.params.id));
  if (!area) {
    throw new ApiError(httpStatus.NOT_FOUND, 'area not found!');
  }
  res.send({ data: area, message: 'area detail' });
});

const updateArea = catchAsync(async (req: Request, res: Response) => {
  const area = await areaService.updateAreaById(parseInt(req.params.id), {
    ...req.body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("area_*");
  res.send({ data: area, message: 'area updated' });
});

const deleteArea = catchAsync(async (req: Request, res: Response) => {
  await areaService.deleteAreaById(parseInt(req.params.id));
  // invalidate cache
  // await invalidateCache("area_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getAreas,
  createArea,
  getArea,
  updateArea,
  deleteArea,
};
