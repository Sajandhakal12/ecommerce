
    import { status as httpStatus } from 'http-status';
    import {Review} from '../entity';
    import ApiError from '../utils/ApiError';
    import { IReview, IReviewUpdate } from '../interfaces';
    import { AppDataSource } from '../db';
    import { ObjectLiteral } from 'typeorm';

    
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
      }>=> {
        const reviewRepository = AppDataSource.getRepository(Review);
        const [reviews, total] = await reviewRepository.findAndCount({
          where: filter,
          order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
          take: options.limit,
          skip: (options.page - 1) * options.limit,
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
        const review = new Review();
        Object.assign(review, reviewBody);
        await userRepository.save(review);
        return review;
    };
    
    /**
     * Get Review by id
     * @param {ObjectId} id
     * @returns {Promise<Review>}
     */
    const getReviewById = async (id:number): Promise<Review> => {
        const reviewRepository = AppDataSource.getRepository(Review);
        const review = await reviewRepository.findOne({
          where: { id },
        });
        return review;
    };
    
    /**
     * Update Review by id
     * @param {ObjectId} ReviewId
     * @param {Object} updateBody
     * @returns {Promise<Review>}
     */
    const updateReviewById = async (reviewId:number, updateBody: IReviewUpdate): Promise<IReview> => {
        const reviewRepository = AppDataSource.getRepository(Review);
        const review = await reviewRepository.findOne({
          where: { id: reviewId },
        });
        if (!review) {
          throw new ApiError(httpStatus.NOT_FOUND, "Review not found!");
        }
        Object.assign(review, updateBody);
        const savedreview = await reviewRepository.save(review);
        return savedreview;
    };
    
    /**
     * Delete review by id
     * @param {ObjectId} reviewId
     * @returns {Promise<ANM>}
     */
    const deleteReviewById = async (reviewId:number) => {
        const reviewRepository = AppDataSource.getRepository(Review);
        const review = await reviewRepository.findOne({
          where: { id: reviewId },
        });
        if (!review) {
          throw new ApiError(httpStatus.NOT_FOUND, 'Review not found');
        }
        await reviewRepository.remove(review);
        return review;
    };
    
    export default {
      getReviews,
      createReview,
      getReviewById,
      updateReviewById,
      deleteReviewById,
    };
    