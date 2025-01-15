
      import { Request, Response } from 'express';
      import { status as httpStatus } from 'http-status';
      import pick from '../utils/pick';
      import ApiError from '../utils/ApiError';
      import catchAsync from '../utils/catchAsync';
      import faqService from '../services/faq.service';
      // import redisClient from '../redis-client';
      // import invalidateCache from '../utils/invalidateCache';
      
      const getFaqs = catchAsync(async (req: Request, res: Response) => {
        const filter = pick(req.query, ["name"]);
        if (filter.name) {
          filter.name = { $regex: filter.name, $options: "" };
        }
        const options = pick(req.query, ["sortBy", "limit", "page"]);
        // const cacheKey = "faq_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
        // const cachedResult = await redisClient.get(cacheKey);
        // if (cachedResult) {
        //   const result = JSON.parse(cachedResult);
        //   res.send({ data: result, message: "faq lists", cache:true});
        //   return;
        // }else{
          const result = await faqService.getFaqs(filter, options);
          // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
          res.send({ data: result, message: "faq lists" });
        // }
      
      });
      
      const createFaq = catchAsync(async (req: Request, res: Response) => {
        const faq = await faqService.createFaq({
          ...req.body,
          createdBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("faq_*");

        res.status(httpStatus.CREATED).send({ data: faq, message: "faq created" });
      });
      
      const getFaq = catchAsync(async (req: Request, res: Response) => {
        const faq = await faqService.getFaqById(parseInt(req.params.id));
        if (!faq) {
          throw new ApiError(httpStatus.NOT_FOUND, "faq not found!");
        }
        res.send({ data: faq, message: "faq detail" });
      });
      
      const updateFaq = catchAsync(async (req: Request, res: Response) => {
        const faq = await faqService.updateFaqById(parseInt(req.params.id), {
          ...req.body,
          updatedBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("faq_*");
        res.send({ data: faq, message: "faq updated" });
      });
      
      const deleteFaq = catchAsync(async (req: Request, res: Response) => {
        await faqService.deleteFaqById(parseInt(req.params.id));
        // invalidate cache
        // await invalidateCache("faq_*");
        res.status(httpStatus.NO_CONTENT).send();
      });
      
      export default {
        getFaqs,
        createFaq,
        getFaq,
        updateFaq,
        deleteFaq,
      };