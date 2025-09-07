import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Testimonial } from '../entity';
import { ITestimonial, ITestimonialUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for testimonial
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getTestimonials = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const testimonialRepository = AppDataSource.getRepository(Testimonial);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [testimonials, total] = await testimonialRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
  });
  return {
    results: testimonials,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Testimonial
 * @param {Object} testimonialBody
 * @returns {Promise<Testimonial>}
 */
const createTestimonial = async (testimonialBody: ITestimonial): Promise<ITestimonial> => {
  const userRepository = AppDataSource.getRepository(Testimonial);
  const testimonial = new Testimonial();
  Object.assign(testimonial, testimonialBody);
  await userRepository.save(testimonial);
  return testimonial;
};

/**
 * Get Testimonial by id
 * @param {ObjectId} id
 * @returns {Promise<Testimonial>}
 */
const getTestimonialById = async (id: number): Promise<Testimonial> => {
  const testimonialRepository = AppDataSource.getRepository(Testimonial);
  const testimonial = await testimonialRepository.findOne({
    where: { id },
  });
  return testimonial;
};

/**
 * Update Testimonial by id
 * @param {ObjectId} TestimonialId
 * @param {Object} updateBody
 * @returns {Promise<Testimonial>}
 */
const updateTestimonialById = async (testimonialId: number, updateBody: ITestimonialUpdate): Promise<ITestimonial> => {
  const testimonialRepository = AppDataSource.getRepository(Testimonial);
  const testimonial = await testimonialRepository.findOne({
    where: { id: testimonialId },
  });
  if (!testimonial) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Testimonial not found!');
  }
  Object.assign(testimonial, updateBody);
  const savedtestimonial = await testimonialRepository.save(testimonial);
  return savedtestimonial;
};

/**
 * Delete testimonial by id
 * @param {ObjectId} testimonialId
 * @returns {Promise<ANM>}
 */
const deleteTestimonialById = async (testimonialId: number) => {
  const testimonialRepository = AppDataSource.getRepository(Testimonial);
  const testimonial = await testimonialRepository.findOne({
    where: { id: testimonialId },
  });
  if (!testimonial) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Testimonial not found');
  }
  await testimonialRepository.remove(testimonial);
  return testimonial;
};

export default {
  getTestimonials,
  createTestimonial,
  getTestimonialById,
  updateTestimonialById,
  deleteTestimonialById,
};
