import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import pick from '../utils/pick';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import menuService from '../services/menu.service';
import { IsNull, ILike } from 'typeorm';
// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getMenus = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['title', 'type', 'parent']);
  if (filter.title) {
    filter.title = ILike(`%${filter.title}%`);
  } else delete filter.title;

  if (filter.parent) {
    filter.parent = IsNull();
  } else delete filter.parent;

  if (filter.type === 'published') {
    filter.isPublished = true;
  } else if (filter.type === 'unpublished') {
    filter.isPublished = false;
  }
  delete filter.type;

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "menu_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "menu lists", cache:true});
  //   return;
  // }else{
  const result = await menuService.getMenus(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'menu lists' });
  // }
});

const createMenu = catchAsync(async (req: Request, res: Response) => {
  const body = req.body;
  if (body.products && body.products.length) {
    body.products = body.products.map((id: number) => ({ id }));
  }

  if (body.categories && body.categories.length) {
    body.categories = body.categories.map((id: number) => ({ id }));
  }

  if (body.collections && body.collections.length) {
    body.collections = body.collections.map((id: number) => ({ id }));
  }
  const menu = await menuService.createMenu({
    ...body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("menu_*");

  res.status(httpStatus.CREATED).send({ data: menu, message: 'menu created' });
});

const getMenu = catchAsync(async (req: Request, res: Response) => {
  const menu = await menuService.getMenuById(parseInt(req.params.id));
  if (!menu) {
    throw new ApiError(httpStatus.NOT_FOUND, 'menu not found!');
  }
  res.send({ data: menu, message: 'menu detail' });
});

const updateMenu = catchAsync(async (req: Request, res: Response) => {
  const body = req.body;
  if (body.products && body.products.length) {
    body.products = body.products.map((id: number) => ({ id }));
  }
  if (body.categories && body.categories.length) {
    body.categories = body.categories.map((id: number) => ({ id }));
  }

  if (body.collections && body.collections.length) {
    body.collections = body.collections.map((id: number) => ({ id }));
  }
  const menu = await menuService.updateMenuById(parseInt(req.params.id), {
    ...body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("menu_*");
  res.send({ data: menu, message: 'menu updated' });
});

const deleteMenu = catchAsync(async (req: Request, res: Response) => {
  await menuService.deleteMenuById(parseInt(req.params.id));
  // invalidate cache
  // await invalidateCache("menu_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getMenus,
  createMenu,
  getMenu,
  updateMenu,
  deleteMenu,
};
