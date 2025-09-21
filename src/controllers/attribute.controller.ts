import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import { ILike } from 'typeorm';
import redisClient from '../redis-client';
import attributeService from '../services/attribute.service';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import invalidateCache from '../utils/invalidateCache';
import pick from '../utils/pick';

const getAttributes = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name', 'type', 'isFilterable', 'categories']);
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
  const cacheKey = 'attribute_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
  const cachedResult = await redisClient.get(cacheKey);
  if (cachedResult) {
    const result = JSON.parse(cachedResult);
    res.send({ data: result, message: 'attribute lists', cache: true });
    return;
  } else {
    const result = await attributeService.getAttributes(filter, options);
    await redisClient.set(cacheKey, JSON.stringify(result), { EX: 60 });
    res.send({ data: result, message: 'attribute lists' });
  }
});

const createAttribute = catchAsync(async (req: Request, res: Response) => {
  const body = {
    ...req.body,
  };
  if (body.categories?.length) {
    body.categories = body.categories.map((id: number) => ({ id }));
  }
  const attribute = await attributeService.createAttribute({
    ...body,
    createdBy: req.user.id,
  });

  // invalidate cache
  await invalidateCache('attribute_*');

  res.status(httpStatus.CREATED).send({ data: attribute, message: 'attribute created' });
});

const getAttribute = catchAsync(async (req: Request, res: Response) => {
  const attribute = await attributeService.getAttributeById(parseInt(req.params.id));
  if (!attribute) {
    throw new ApiError(httpStatus.NOT_FOUND, 'attribute not found!');
  }
  res.send({ data: attribute, message: 'attribute detail' });
});

const updateAttribute = catchAsync(async (req: Request, res: Response) => {
  const body = {
    ...req.body,
  };
  if (body.categories?.length) {
    body.categories = body.categories.map((id: number) => ({ id }));
  }
  const attribute = await attributeService.updateAttributeById(parseInt(req.params.id), {
    ...body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  await invalidateCache('attribute_*');
  res.send({ data: attribute, message: 'attribute updated' });
});

const deleteAttribute = catchAsync(async (req: Request, res: Response) => {
  await attributeService.deleteAttributeById(parseInt(req.params.id));
  // invalidate cache
  await invalidateCache('attribute_*');
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getAttributes,
  createAttribute,
  getAttribute,
  updateAttribute,
  deleteAttribute,
};
