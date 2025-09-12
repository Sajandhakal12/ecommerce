import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Product, Review } from '../entity';
import { IReview, IReviewUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for review
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getReviews = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const reviewRepository = AppDataSource.getRepository(Review);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [reviews, total] = await reviewRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
    relations: ['user', 'product'],
  });
  return {
    results: reviews,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Review
 * @param {Object} reviewBody
 * @returns {Promise<Review>}
 */
const createReview = async (reviewBody: IReview): Promise<IReview> => {
  const userRepository = AppDataSource.getRepository(Review);
  const productRepository = AppDataSource.getRepository(Product);
  const review = new Review();
  Object.assign(review, reviewBody);
  await userRepository.save(review);

  // Step 2: Calculate the new average rating for the product
  const { avgRating } = await userRepository
    .createQueryBuilder('review')
    .select('COALESCE(AVG(review.rating), 0)', 'avgRating')
    .where('review.product = :product', { product: review.product })
    .getRawOne();

  // Step 3: Update the product with the new average rating
  await productRepository.update(review.product as any, { averageRating: avgRating });
  return review;
};

/**
 * Get Review by id
 * @param {ObjectId} id
 * @returns {Promise<Review>}
 */
const getReviewById = async (id: number, user?: any): Promise<Review> => {
  const reviewRepository = AppDataSource.getRepository(Review);

  const filter: any = {
    id,
  };

  if (user) {
    filter.user = { id: user };
  }

  const review = await reviewRepository.findOne({
    where: filter,
    relations: ['user', 'product'],
  });
  return review;
};

/**
 * Update Review by id
 * @param {ObjectId} ReviewId
 * @param {Object} updateBody
 * @returns {Promise<Review>}
 */
const updateReviewById = async (reviewId: number, updateBody: IReviewUpdate, user?: any): Promise<IReview> => {
  const reviewRepository = AppDataSource.getRepository(Review);
  const productRepository = AppDataSource.getRepository(Product);

  const filter: any = {
    id: reviewId,
  };
  if (user) {
    filter.user = { id: user };
  }
  const review = await reviewRepository.findOne({
    where: filter,
    relations: ['product'],
  });

  if (!review) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Review not found!');
  }

  console.log(updateBody, review, 'review');
  Object.assign(review, updateBody);
  const savedreview = await reviewRepository.save(review);

  if (review?.product?.id) {
    // Step 2: Calculate the new average rating for the product
    const { avgRating } = await reviewRepository
      .createQueryBuilder('review')
      .select('COALESCE(AVG(review.rating), 0)', 'avgRating')
      .where('review.product = :product', { product: review.product.id })
      .getRawOne();

    // Step 3: Update the product with the new average rating
    await productRepository.update(review.product.id as any, { averageRating: avgRating });
  }
  return savedreview;
};

/**
 * Delete review by id
 * @param {ObjectId} reviewId
 * @returns {Promise<ANM>}
 */
const deleteReviewById = async (reviewId: number, user?: any) => {
  const reviewRepository = AppDataSource.getRepository(Review);
  const productRepository = AppDataSource.getRepository(Product);

  const filter: any = {
    id: reviewId,
  };
  if (user) {
    filter.user = { id: user };
  }
  const review = await reviewRepository.findOne({
    where: filter,
    relations: ['product'],
  });

  if (!review) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Review not found');
  }
  await reviewRepository.remove(review);
  // Step 2: Calculate the new average rating for the product
  if (review?.product) {
    const { avgRating } = await reviewRepository
      .createQueryBuilder('review')
      .select('COALESCE(AVG(review.rating), 0)', 'avgRating')
      .where('review.product = :product', { product: review.product.id })
      .getRawOne();

    // Step 3: Update the product with the new average rating
    await productRepository.update(review.product.id as any, { averageRating: avgRating });
  }
  return review;
};

export default {
  getReviews,
  createReview,
  getReviewById,
  updateReviewById,
  deleteReviewById,
};
