import { status as httpStatus } from 'http-status';
import { Coupon } from '../entity';
import ApiError from '../utils/ApiError';
import { ICoupon, ICouponUpdate } from '../interfaces';
import { AppDataSource } from '../db';
import { ObjectLiteral } from 'typeorm';

/**
 * Query for coupon
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCoupons = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const couponRepository = AppDataSource.getRepository(Coupon);
  const [coupons, total] = await couponRepository.findAndCount({
    where: filter,
    order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
  });
  return {
    results: coupons,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Coupon
 * @param {Object} couponBody
 * @returns {Promise<Coupon>}
 */
const createCoupon = async (couponBody: ICoupon): Promise<ICoupon> => {
  const userRepository = AppDataSource.getRepository(Coupon);
  const coupon = new Coupon();
  Object.assign(coupon, couponBody);
  await userRepository.save(coupon);
  return coupon;
};

/**
 * Get Coupon by id
 * @param {ObjectId} id
 * @returns {Promise<Coupon>}
 */
const getCouponById = async (id: number): Promise<Coupon> => {
  const couponRepository = AppDataSource.getRepository(Coupon);
  const coupon = await couponRepository.findOne({
    where: { id },
  });
  return coupon;
};

const getCouponByCode = async (code: string): Promise<Coupon> => {
  const couponRepository = AppDataSource.getRepository(Coupon);
  const coupon = await couponRepository.findOne({
    where: { code },
  });
  return coupon;
};

/**
 * Update Coupon by id
 * @param {ObjectId} CouponId
 * @param {Object} updateBody
 * @returns {Promise<Coupon>}
 */
const updateCouponById = async (couponId: number, updateBody: ICouponUpdate): Promise<ICoupon> => {
  const couponRepository = AppDataSource.getRepository(Coupon);
  const coupon = await couponRepository.findOne({
    where: { id: couponId },
  });
  if (!coupon) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Coupon not found!');
  }
  Object.assign(coupon, updateBody);
  const savedcoupon = await couponRepository.save(coupon);
  return savedcoupon;
};

/**
 * Delete coupon by id
 * @param {ObjectId} couponId
 * @returns {Promise<ANM>}
 */
const deleteCouponById = async (couponId: number) => {
  const couponRepository = AppDataSource.getRepository(Coupon);
  const coupon = await couponRepository.findOne({
    where: { id: couponId },
  });
  if (!coupon) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Coupon not found');
  }
  await couponRepository.remove(coupon);
  return coupon;
};

export default {
  getCoupons,
  createCoupon,
  getCouponById,
  updateCouponById,
  deleteCouponById,
  getCouponByCode,
};
