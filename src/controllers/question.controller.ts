import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import pick from '../utils/pick';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import questionService from '../services/question.service';
import { ILike } from 'typeorm';
// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';

const getQuestions = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['name']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  }
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  // const cacheKey = "question_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
  // const cachedResult = await redisClient.get(cacheKey);
  // if (cachedResult) {
  //   const result = JSON.parse(cachedResult);
  //   res.send({ data: result, message: "question lists", cache:true});
  //   return;
  // }else{
  const result = await questionService.getQuestions(filter, options);
  // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
  res.send({ data: result, message: 'question lists' });
  // }
});

const createQuestion = catchAsync(async (req: Request, res: Response) => {
  const question = await questionService.createQuestion({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  // await invalidateCache("question_*");

  res.status(httpStatus.CREATED).send({ data: question, message: 'question created' });
});

const getQuestion = catchAsync(async (req: Request, res: Response) => {
  const question = await questionService.getQuestionById(parseInt(req.params.id), req.query.customer as any);
  if (!question) {
    throw new ApiError(httpStatus.NOT_FOUND, 'question not found!');
  }
  res.send({ data: question, message: 'question detail' });
});

const updateQuestion = catchAsync(async (req: Request, res: Response) => {
  const question = await questionService.updateQuestionById(
    parseInt(req.params.id),
    {
      ...req.body,
      updatedBy: req.user.id,
    },
    req.query.customer as any,
  );
  // invalidate cache
  // await invalidateCache("question_*");
  res.send({ data: question, message: 'question updated' });
});

const deleteQuestion = catchAsync(async (req: Request, res: Response) => {
  await questionService.deleteQuestionById(parseInt(req.params.id), req.query.customer as any);
  // invalidate cache
  // await invalidateCache("question_*");
  res.status(httpStatus.NO_CONTENT).send();
});

export default {
  getQuestions,
  createQuestion,
  getQuestion,
  updateQuestion,
  deleteQuestion,
};
