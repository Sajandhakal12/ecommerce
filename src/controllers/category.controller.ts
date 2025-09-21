import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import { ILike, In, IsNull, Not } from 'typeorm';
import redisClient from '../redis-client';
import categoryService from '../services/category.service';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import invalidateCache from '../utils/invalidateCache';
import pick from '../utils/pick';

const getCategorys = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name', 'type', 'parent']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  } else delete filter.name;

  if (filter.type === 'published') {
    filter.isPublished = true;
  } else if (filter.type === 'unpublished') {
    filter.isPublished = false;
  }

  if (filter.parent) {
    filter.parentCategory = IsNull();
    delete filter.parent;
  } else delete filter.parent;

  if (filter.categories) {
    try {
      const categories = JSON.parse(filter.categories);
      if (categories.length > 0) {
        filter.parentCategory = categories.map((id: number) => ({ id }));
        filter.id = Not(In(categories));
      }
    } catch (e) {
    } finally {
      delete filter.categories;
    }
  }

  delete filter.type;
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  const cacheKey = 'category_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
  const cachedResult = await redisClient.get(cacheKey);
  if (cachedResult) {
    const result = JSON.parse(cachedResult);
    res.send({ data: result, message: 'category lists', cache: true });
    return;
  } else {
    const result = await categoryService.getCategorys(filter, options);
    await redisClient.set(cacheKey, JSON.stringify(result), { EX: 60 });
    res.send({ data: result, message: 'category lists' });
  }
});

const createCategory = catchAsync(async (req: Request, res: Response) => {
  const body = {
    ...req.body,
  };
  if (body.brands?.length) {
    body.brands = body.brands.map((id: number) => ({ id }));
  }
  const category = await categoryService.createCategory({
    ...body,
    createdBy: req.user.id,
  });
  // invalidate cache
  await invalidateCache('category_*');

  res.status(httpStatus.CREATED).send({ data: category, message: 'category created' });
});

const getCategory = catchAsync(async (req: Request, res: Response) => {
  const category = await categoryService.getCategoryById(parseInt(req.params.id));
  if (!category) {
    throw new ApiError(httpStatus.NOT_FOUND, 'category not found!');
  }
  res.send({ data: category, message: 'category detail' });
});

const updateCategory = catchAsync(async (req: Request, res: Response) => {
  const body = {
    ...req.body,
  };
  if (body.brands?.length) {
    body.brands = body.brands.map((id: number) => ({ id }));
  }
  const category = await categoryService.updateCategoryById(parseInt(req.params.id), {
    ...body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  await invalidateCache('category_*');
  res.send({ data: category, message: 'category updated' });
});

const deleteCategory = catchAsync(async (req: Request, res: Response) => {
  await categoryService.deleteCategoryById(parseInt(req.params.id));
  // invalidate cache
  await invalidateCache('category_*');
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getCategorys,
  createCategory,
  getCategory,
  updateCategory,
  deleteCategory,
};
