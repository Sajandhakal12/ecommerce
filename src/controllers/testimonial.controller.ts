import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import pick from '../utils/pick';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import testimonialService from '../services/testimonial.service';
import { ILike } from 'typeorm';
// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getTestimonials = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['author', 'type']);
  if (filter.author) {
    filter.author = ILike(`%${filter.author}%`);
  } else delete filter.author;
  if (filter.type === 'published') {
    filter.isPublished = true;
  } else if (filter.type === 'unpublished') {
    filter.isPublished = false;
  }
  delete filter.type;
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "testimonial_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "testimonial lists", cache:true});
  //   return;
  // }else{
  const result = await testimonialService.getTestimonials(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'testimonial lists' });
  // }
});

const createTestimonial = catchAsync(async (req: Request, res: Response) => {
  const testimonial = await testimonialService.createTestimonial({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("testimonial_*");

  res.status(httpStatus.CREATED).send({ data: testimonial, message: 'testimonial created' });
});

const getTestimonial = catchAsync(async (req: Request, res: Response) => {
  const testimonial = await testimonialService.getTestimonialById(parseInt(req.params.id));
  if (!testimonial) {
    throw new ApiError(httpStatus.NOT_FOUND, 'testimonial not found!');
  }
  res.send({ data: testimonial, message: 'testimonial detail' });
});

const updateTestimonial = catchAsync(async (req: Request, res: Response) => {
  const testimonial = await testimonialService.updateTestimonialById(parseInt(req.params.id), {
    ...req.body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("testimonial_*");
  res.send({ data: testimonial, message: 'testimonial updated' });
});

const deleteTestimonial = catchAsync(async (req: Request, res: Response) => {
  await testimonialService.deleteTestimonialById(parseInt(req.params.id));
  // invalidate cache
  // await invalidateCache("testimonial_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getTestimonials,
  createTestimonial,
  getTestimonial,
  updateTestimonial,
  deleteTestimonial,
};
