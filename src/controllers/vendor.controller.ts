
      import { Request, Response } from 'express';
      import { status as httpStatus } from 'http-status';
      import pick from '../utils/pick';
      import ApiError from '../utils/ApiError';
      import catchAsync from '../utils/catchAsync';
      import vendorService from '../services/vendor.service';
      // import redisClient from '../redis-client';
      // import invalidateCache from '../utils/invalidateCache';
      
      const getVendors = catchAsync(async (req: Request, res: Response) => {
        const filter = pick(req.query, ["name"]);
        if (filter.name) {
          filter.name = { $regex: filter.name, $options: "" };
        }
        const options = pick(req.query, ["sortBy", "limit", "page"]);
        // const cacheKey = "vendor_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
        // const cachedResult = await redisClient.get(cacheKey);
        // if (cachedResult) {
        //   const result = JSON.parse(cachedResult);
        //   res.send({ data: result, message: "vendor lists", cache:true});
        //   return;
        // }else{
          const result = await vendorService.getVendors(filter, options);
          // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
          res.send({ data: result, message: "vendor lists" });
        // }
      
      });
      
      const createVendor = catchAsync(async (req: Request, res: Response) => {
        const vendor = await vendorService.createVendor({
          ...req.body,
          createdBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("vendor_*");

        res.status(httpStatus.CREATED).send({ data: vendor, message: "vendor created" });
      });
      
      const getVendor = catchAsync(async (req: Request, res: Response) => {
        const vendor = await vendorService.getVendorById(parseInt(req.params.id));
        if (!vendor) {
          throw new ApiError(httpStatus.NOT_FOUND, "vendor not found!");
        }
        res.send({ data: vendor, message: "vendor detail" });
      });
      
      const updateVendor = catchAsync(async (req: Request, res: Response) => {
        const vendor = await vendorService.updateVendorById(parseInt(req.params.id), {
          ...req.body,
          updatedBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("vendor_*");
        res.send({ data: vendor, message: "vendor updated" });
      });
      
      const deleteVendor = catchAsync(async (req: Request, res: Response) => {
        await vendorService.deleteVendorById(parseInt(req.params.id));
        // invalidate cache
        // await invalidateCache("vendor_*");
        res.status(httpStatus.NO_CONTENT).send();
      });
      
      export default {
        getVendors,
        createVendor,
        getVendor,
        updateVendor,
        deleteVendor,
      };