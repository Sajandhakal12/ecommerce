
      import { Request, Response } from 'express';
      import { status as httpStatus } from 'http-status';
      import pick from '../utils/pick';
      import ApiError from '../utils/ApiError';
      import catchAsync from '../utils/catchAsync';
      import reviewService from '../services/review.service';
      // import redisClient from '../redis-client';
      // import invalidateCache from '../utils/invalidateCache';
      
      const getReviews = catchAsync(async (req: Request, res: Response) => {
        const filter = pick(req.query, ["name"]);
        if (filter.name) {
          filter.name = { $regex: filter.name, $options: "" };
        }
        const options = pick(req.query, ["sortBy", "limit", "page"]);
        // const cacheKey = "review_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
        // const cachedResult = await redisClient.get(cacheKey);
        // if (cachedResult) {
        //   const result = JSON.parse(cachedResult);
        //   res.send({ data: result, message: "review lists", cache:true});
        //   return;
        // }else{
          const result = await reviewService.getReviews(filter, options);
          // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
          res.send({ data: result, message: "review lists" });
        // }
      
      });
      
      const createReview = catchAsync(async (req: Request, res: Response) => {
        const review = await reviewService.createReview({
          ...req.body,
          createdBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("review_*");

        res.status(httpStatus.CREATED).send({ data: review, message: "review created" });
      });
      
      const getReview = catchAsync(async (req: Request, res: Response) => {
        const review = await reviewService.getReviewById(parseInt(req.params.id));
        if (!review) {
          throw new ApiError(httpStatus.NOT_FOUND, "review not found!");
        }
        res.send({ data: review, message: "review detail" });
      });
      
      const updateReview = catchAsync(async (req: Request, res: Response) => {
        const review = await reviewService.updateReviewById(parseInt(req.params.id), {
          ...req.body,
          updatedBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("review_*");
        res.send({ data: review, message: "review updated" });
      });
      
      const deleteReview = catchAsync(async (req: Request, res: Response) => {
        await reviewService.deleteReviewById(parseInt(req.params.id));
        // invalidate cache
        // await invalidateCache("review_*");
        res.status(httpStatus.NO_CONTENT).send();
      });
      
      export default {
        getReviews,
        createReview,
        getReview,
        updateReview,
        deleteReview,
      };