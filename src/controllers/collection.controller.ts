import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import pick from '../utils/pick';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import collectionService from '../services/collection.service';
import { ILike } from 'typeorm';
// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getCollections = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name', 'type', 'collectionType']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  } else delete filter.name;
  if (filter.type === 'published') {
    filter.isPublished = true;
  } else if (filter.type === 'unpublished') {
    filter.isPublished = false;
  }
  if (filter.collectionType) {
    filter.type = ILike(`${filter.collectionType}`);
    delete filter.collectionType;
  }

  delete filter.type;
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "collection_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "collection lists", cache:true});
  //   return;
  // }else{
  const result = await collectionService.getCollections(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'collection lists' });
  // }
});

const createCollection = catchAsync(async (req: Request, res: Response) => {
  const body = {
    ...req.body,
  };

  if (body.products?.length) {
    body.products = body.products.map((id: number) => ({ id }));
  }
  const collection = await collectionService.createCollection({
    ...body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("collection_*");

  res.status(httpStatus.CREATED).send({ data: collection, message: 'collection created' });
});

const getCollection = catchAsync(async (req: Request, res: Response) => {
  const collection = await collectionService.getCollectionById(parseInt(req.params.id));
  if (!collection) {
    throw new ApiError(httpStatus.NOT_FOUND, 'collection not found!');
  }
  res.send({ data: collection, message: 'collection detail' });
});

const updateCollection = catchAsync(async (req: Request, res: Response) => {
  const body = {
    ...req.body,
  };

  if (body.products?.length) {
    body.products = body.products.map((id: number) => ({ id }));
  }
  const collection = await collectionService.updateCollectionById(parseInt(req.params.id), {
    ...body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("collection_*");
  res.send({ data: collection, message: 'collection updated' });
});

const deleteCollection = catchAsync(async (req: Request, res: Response) => {
  await collectionService.deleteCollectionById(parseInt(req.params.id));
  // invalidate cache
  // await invalidateCache("collection_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getCollections,
  createCollection,
  getCollection,
  updateCollection,
  deleteCollection,
};
