
      import { Request, Response } from 'express';
      import { status as httpStatus } from 'http-status';
      import pick from '../utils/pick';
      import ApiError from '../utils/ApiError';
      import catchAsync from '../utils/catchAsync';
      import blogService from '../services/blog.service';
      // import redisClient from '../redis-client';
      // import invalidateCache from '../utils/invalidateCache';
      
      const getBlogs = catchAsync(async (req: Request, res: Response) => {
        const filter = pick(req.query, ["name"]);
        if (filter.name) {
          filter.name = { $regex: filter.name, $options: "" };
        }
        const options = pick(req.query, ["sortBy", "limit", "page"]);
        // const cacheKey = "blog_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
        // const cachedResult = await redisClient.get(cacheKey);
        // if (cachedResult) {
        //   const result = JSON.parse(cachedResult);
        //   res.send({ data: result, message: "blog lists", cache:true});
        //   return;
        // }else{
          const result = await blogService.getBlogs(filter, options);
          // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
          res.send({ data: result, message: "blog lists" });
        // }
      
      });
      
      const createBlog = catchAsync(async (req: Request, res: Response) => {
        const blog = await blogService.createBlog({
          ...req.body,
          createdBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("blog_*");

        res.status(httpStatus.CREATED).send({ data: blog, message: "blog created" });
      });
      
      const getBlog = catchAsync(async (req: Request, res: Response) => {
        const blog = await blogService.getBlogById(parseInt(req.params.id));
        if (!blog) {
          throw new ApiError(httpStatus.NOT_FOUND, "blog not found!");
        }
        res.send({ data: blog, message: "blog detail" });
      });
      
      const updateBlog = catchAsync(async (req: Request, res: Response) => {
        const blog = await blogService.updateBlogById(parseInt(req.params.id), {
          ...req.body,
          updatedBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("blog_*");
        res.send({ data: blog, message: "blog updated" });
      });
      
      const deleteBlog = catchAsync(async (req: Request, res: Response) => {
        await blogService.deleteBlogById(parseInt(req.params.id));
        // invalidate cache
        // await invalidateCache("blog_*");
        res.status(httpStatus.NO_CONTENT).send();
      });
      
      export default {
        getBlogs,
        createBlog,
        getBlog,
        updateBlog,
        deleteBlog,
      };