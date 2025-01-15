
      import { Request, Response } from 'express';
      import { status as httpStatus } from 'http-status';
      import pick from '../utils/pick';
      import ApiError from '../utils/ApiError';
      import catchAsync from '../utils/catchAsync';
      import attributeService from '../services/attribute.service';
      // import redisClient from '../redis-client';
      // import invalidateCache from '../utils/invalidateCache';
      
      const getAttributes = catchAsync(async (req: Request, res: Response) => {
        const filter = pick(req.query, ["name"]);
        if (filter.name) {
          filter.name = { $regex: filter.name, $options: "" };
        }
        const options = pick(req.query, ["sortBy", "limit", "page"]);
        // const cacheKey = "attribute_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
        // const cachedResult = await redisClient.get(cacheKey);
        // if (cachedResult) {
        //   const result = JSON.parse(cachedResult);
        //   res.send({ data: result, message: "attribute lists", cache:true});
        //   return;
        // }else{
          const result = await attributeService.getAttributes(filter, options);
          // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
          res.send({ data: result, message: "attribute lists" });
        // }
      
      });
      
      const createAttribute = catchAsync(async (req: Request, res: Response) => {
        const attribute = await attributeService.createAttribute({
          ...req.body,
          createdBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("attribute_*");

        res.status(httpStatus.CREATED).send({ data: attribute, message: "attribute created" });
      });
      
      const getAttribute = catchAsync(async (req: Request, res: Response) => {
        const attribute = await attributeService.getAttributeById(parseInt(req.params.id));
        if (!attribute) {
          throw new ApiError(httpStatus.NOT_FOUND, "attribute not found!");
        }
        res.send({ data: attribute, message: "attribute detail" });
      });
      
      const updateAttribute = catchAsync(async (req: Request, res: Response) => {
        const attribute = await attributeService.updateAttributeById(parseInt(req.params.id), {
          ...req.body,
          updatedBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("attribute_*");
        res.send({ data: attribute, message: "attribute updated" });
      });
      
      const deleteAttribute = catchAsync(async (req: Request, res: Response) => {
        await attributeService.deleteAttributeById(parseInt(req.params.id));
        // invalidate cache
        // await invalidateCache("attribute_*");
        res.status(httpStatus.NO_CONTENT).send();
      });
      
      export default {
        getAttributes,
        createAttribute,
        getAttribute,
        updateAttribute,
        deleteAttribute,
      };