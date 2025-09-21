import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import { ILike } from 'typeorm';
import redisClient from '../redis-client';
import brandService from '../services/brand.service';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import invalidateCache from '../utils/invalidateCache';
import pick from '../utils/pick';

const getBrands = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name', 'type', 'categories']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  } else delete filter.name;

  if (filter.type === 'published') {
    filter.isPublished = true;
  } else if (filter.type === 'unpublished') {
    filter.isPublished = false;
  }
  delete filter.type;

  if (filter.categories) {
    try {
      const categories = JSON.parse(filter.categories);
      if (categories.length > 0) {
        filter.categories = categories.map((id: number) => ({ id }));
      } else delete filter.categories;
    } catch (e) {
      delete filter.categories;
    }
  }

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  const cacheKey = 'brand_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
  const cachedResult = await redisClient.get(cacheKey);
  if (cachedResult) {
    const result = JSON.parse(cachedResult);
    res.send({ data: result, message: 'brand lists', cache: true });
    return;
  } else {
    const result = await brandService.getBrands(filter, options);
    await redisClient.set(cacheKey, JSON.stringify(result), { EX: 60 });
    res.send({ data: result, message: 'brand lists' });
  }
});

const createBrand = catchAsync(async (req: Request, res: Response) => {
  const brand = await brandService.createBrand({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  await invalidateCache('brand_*');

  res.status(httpStatus.CREATED).send({ data: brand, message: 'brand created' });
});

const getBrand = catchAsync(async (req: Request, res: Response) => {
  const brand = await brandService.getBrandById(parseInt(req.params.id));
  if (!brand) {
    throw new ApiError(httpStatus.NOT_FOUND, 'brand not found!');
  }
  res.send({ data: brand, message: 'brand detail' });
});

const updateBrand = catchAsync(async (req: Request, res: Response) => {
  const brand = await brandService.updateBrandById(parseInt(req.params.id), {
    ...req.body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  await invalidateCache('brand_*');
  res.send({ data: brand, message: 'brand updated' });
});

const deleteBrand = catchAsync(async (req: Request, res: Response) => {
  await brandService.deleteBrandById(parseInt(req.params.id));
  // invalidate cache
  await invalidateCache('brand_*');
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getBrands,
  createBrand,
  getBrand,
  updateBrand,
  deleteBrand,
};
