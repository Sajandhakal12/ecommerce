import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Question } from '../entity';
import { IQuestion, IQuestionUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for question
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getQuestions = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const questionRepository = AppDataSource.getRepository(Question);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [questions, total] = await questionRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
    relations: ['product', 'customer'],
  });
  return {
    results: questions,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Question
 * @param {Object} questionBody
 * @returns {Promise<Question>}
 */
const createQuestion = async (questionBody: IQuestion): Promise<IQuestion> => {
  const userRepository = AppDataSource.getRepository(Question);
  const question = new Question();
  Object.assign(question, questionBody);
  await userRepository.save(question);
  return question;
};

/**
 * Get Question by id
 * @param {ObjectId} id
 * @returns {Promise<Question>}
 */
const getQuestionById = async (id: number, customerId?: number): Promise<Question> => {
  const questionRepository = AppDataSource.getRepository(Question);
  const filter: any = { id };
  if (customerId) filter.customer = customerId;
  const question = await questionRepository.findOne({
    where: filter,
    relations: ['product', 'customer'],
  });
  return question;
};

/**
 * Update Question by id
 * @param {ObjectId} QuestionId
 * @param {Object} updateBody
 * @returns {Promise<Question>}
 */
const updateQuestionById = async (
  questionId: number,
  updateBody: IQuestionUpdate,
  customerId?: number,
): Promise<IQuestion> => {
  const questionRepository = AppDataSource.getRepository(Question);

  const filter: any = { id: questionId };
  if (customerId) filter.customer = customerId;
  const question = await questionRepository.findOne({
    where: filter,
  });
  if (!question) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Question not found!');
  }
  Object.assign(question, updateBody);
  const savedquestion = await questionRepository.save(question);
  return savedquestion;
};

/**
 * Delete question by id
 * @param {ObjectId} questionId
 * @returns {Promise<ANM>}
 */
const deleteQuestionById = async (questionId: number, customerId?: number) => {
  const questionRepository = AppDataSource.getRepository(Question);
  const filter: any = { id: questionId };
  if (customerId) filter.customer = customerId;
  const question = await questionRepository.findOne({
    where: filter,
  });
  if (!question) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Question not found');
  }
  await questionRepository.remove(question);
  return question;
};

export default {
  getQuestions,
  createQuestion,
  getQuestionById,
  updateQuestionById,
  deleteQuestionById,
};
