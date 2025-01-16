
      import { Request, Response } from 'express';
      import { status as httpStatus } from 'http-status';
      import pick from '../utils/pick';
      import ApiError from '../utils/ApiError';
      import catchAsync from '../utils/catchAsync';
      import brandService from '../services/brand.service';
      // import redisClient from '../redis-client';
      // import invalidateCache from '../utils/invalidateCache';
      
      const getBrands = catchAsync(async (req: Request, res: Response) => {
        const filter = pick(req.query, ["name"]);
        if (filter.name) {
          filter.name = { $regex: filter.name, $options: "" };
        }
        const options = pick(req.query, ["sortBy", "limit", "page"]);
        // const cacheKey = "brand_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
        // const cachedResult = await redisClient.get(cacheKey);
        // if (cachedResult) {
        //   const result = JSON.parse(cachedResult);
        //   res.send({ data: result, message: "brand lists", cache:true});
        //   return;
        // }else{
          const result = await brandService.getBrands(filter, options);
          // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
          res.send({ data: result, message: "brand lists" });
        // }
      
      });
      
      const createBrand = catchAsync(async (req: Request, res: Response) => {
        const brand = await brandService.createBrand({
          ...req.body,
          createdBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("brand_*");

        res.status(httpStatus.CREATED).send({ data: brand, message: "brand created" });
      });
      
      const getBrand = catchAsync(async (req: Request, res: Response) => {
        const brand = await brandService.getBrandById(parseInt(req.params.id));
        if (!brand) {
          throw new ApiError(httpStatus.NOT_FOUND, "brand not found!");
        }
        res.send({ data: brand, message: "brand detail" });
      });
      
      const updateBrand = catchAsync(async (req: Request, res: Response) => {
        const brand = await brandService.updateBrandById(parseInt(req.params.id), {
          ...req.body,
          updatedBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("brand_*");
        res.send({ data: brand, message: "brand updated" });
      });
      
      const deleteBrand = catchAsync(async (req: Request, res: Response) => {
        await brandService.deleteBrandById(parseInt(req.params.id));
        // invalidate cache
        // await invalidateCache("brand_*");
        res.status(httpStatus.NO_CONTENT).send();
      });
      
      export default {
        getBrands,
        createBrand,
        getBrand,
        updateBrand,
        deleteBrand,
      };