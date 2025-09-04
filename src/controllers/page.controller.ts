import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import pick from '../utils/pick';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import pageService from '../services/page.service';
import { ILike } from 'typeorm';

// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getPages = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  } else delete filter.name;

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "page_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "page lists", cache:true});
  //   return;
  // }else{
  const result = await pageService.getPages(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'page lists' });
  // }
});

const createPage = catchAsync(async (req: Request, res: Response) => {
  const page = await pageService.createPage({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("page_*");

  res.status(httpStatus.CREATED).send({ data: page, message: 'page created' });
});

const getPage = catchAsync(async (req: Request, res: Response) => {
  const page = await pageService.getPageById(parseInt(req.params.id));
  if (!page) {
    throw new ApiError(httpStatus.NOT_FOUND, 'page not found!');
  }
  res.send({ data: page, message: 'page detail' });
});

const getPageBySlug = catchAsync(async (req: Request, res: Response) => {
  const page = await pageService.getPageBySlug(req.params.slug);
  if (!page) {
    throw new ApiError(httpStatus.NOT_FOUND, 'page not found!');
  }
  res.send({ data: page, message: 'page detail' });
});

const updatePage = catchAsync(async (req: Request, res: Response) => {
  const page = await pageService.updatePageById(parseInt(req.params.id), {
    ...req.body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("page_*");
  res.send({ data: page, message: 'page updated' });
});

const deletePage = catchAsync(async (req: Request, res: Response) => {
  await pageService.deletePageById(parseInt(req.params.id));
  // invalidate cache
  // await invalidateCache("page_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getPages,
  createPage,
  getPage,
  updatePage,
  deletePage,
  getPageBySlug,
};
