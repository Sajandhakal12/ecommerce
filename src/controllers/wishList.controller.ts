
      import { Request, Response } from 'express';
      import { status as httpStatus } from 'http-status';
      import pick from '../utils/pick';
      import ApiError from '../utils/ApiError';
      import catchAsync from '../utils/catchAsync';
      import wishListService from '../services/wishList.service';
      // import redisClient from '../redis-client';
      // import invalidateCache from '../utils/invalidateCache';
      
      const getWishLists = catchAsync(async (req: Request, res: Response) => {
        const filter = pick(req.query, ["name"]);
        if (filter.name) {
          filter.name = { $regex: filter.name, $options: "" };
        }
        const options = pick(req.query, ["sortBy", "limit", "page"]);
        // const cacheKey = "wishList_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
        // const cachedResult = await redisClient.get(cacheKey);
        // if (cachedResult) {
        //   const result = JSON.parse(cachedResult);
        //   res.send({ data: result, message: "wishList lists", cache:true});
        //   return;
        // }else{
          const result = await wishListService.getWishLists(filter, options);
          // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
          res.send({ data: result, message: "wishList lists" });
        // }
      
      });
      
      const createWishList = catchAsync(async (req: Request, res: Response) => {
        const wishList = await wishListService.createWishList({
          ...req.body,
          createdBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("wishList_*");

        res.status(httpStatus.CREATED).send({ data: wishList, message: "wishList created" });
      });
      
      const getWishList = catchAsync(async (req: Request, res: Response) => {
        const wishList = await wishListService.getWishListById(parseInt(req.params.id));
        if (!wishList) {
          throw new ApiError(httpStatus.NOT_FOUND, "wishList not found!");
        }
        res.send({ data: wishList, message: "wishList detail" });
      });
      
      const updateWishList = catchAsync(async (req: Request, res: Response) => {
        const wishList = await wishListService.updateWishListById(parseInt(req.params.id), {
          ...req.body,
          updatedBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("wishList_*");
        res.send({ data: wishList, message: "wishList updated" });
      });
      
      const deleteWishList = catchAsync(async (req: Request, res: Response) => {
        await wishListService.deleteWishListById(parseInt(req.params.id));
        // invalidate cache
        // await invalidateCache("wishList_*");
        res.status(httpStatus.NO_CONTENT).send();
      });
      
      export default {
        getWishLists,
        createWishList,
        getWishList,
        updateWishList,
        deleteWishList,
      };