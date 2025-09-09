import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import { ILike } from 'typeorm';
import cityService from '../services/city.service';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import pick from '../utils/pick';

// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getCitys = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  } else delete filter.name;

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "city_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "city lists", cache:true});
  //   return;
  // }else{
  const result = await cityService.getCitys(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'city lists' });
  // }
});

const createCity = catchAsync(async (req: Request, res: Response) => {
  const city = await cityService.createCity({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("city_*");

  res.status(httpStatus.CREATED).send({ data: city, message: 'city created' });
});

const getCity = catchAsync(async (req: Request, res: Response) => {
  const city = await cityService.getCityById(parseInt(req.params.id));
  if (!city) {
    throw new ApiError(httpStatus.NOT_FOUND, 'city not found!');
  }
  res.send({ data: city, message: 'city detail' });
});

const updateCity = catchAsync(async (req: Request, res: Response) => {
  const city = await cityService.updateCityById(parseInt(req.params.id), {
    ...req.body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("city_*");
  res.send({ data: city, message: 'city updated' });
});

const deleteCity = catchAsync(async (req: Request, res: Response) => {
  await cityService.deleteCityById(parseInt(req.params.id));
  // invalidate cache
  // await invalidateCache("city_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getCitys,
  createCity,
  getCity,
  updateCity,
  deleteCity,
};
