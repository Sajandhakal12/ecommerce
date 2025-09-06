import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Coupon, Order } from '../entity';
import { ICoupon, ICouponUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';
import { toNum } from '../utils/methods';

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

const getCouponByCode = async (code: string, customer?: number): Promise<Coupon> => {
  const couponRepository = AppDataSource.getRepository(Coupon);
  const orderRepository = AppDataSource.getRepository(Order);

  const coupon = await couponRepository.findOne({
    where: { code },
  });
  const now = new Date();

  if (coupon) {
    const activeFrom = coupon.activeFrom ? new Date(coupon.activeFrom as any) : undefined;
    const expiresAt = coupon.expiresAt ? new Date(coupon.expiresAt as any) : undefined;

    if (activeFrom && now < activeFrom) throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon not active yet');
    if (expiresAt && now > expiresAt) throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon has already expired');

    const maxUsage = toNum(coupon.maxUsage) || null;
    const maxUsagePerUser = toNum(coupon.maxUsagePerUser) || null;

    const totalUsed = await orderRepository.count({
      where: {
        coupon: coupon.id as any,
      },
    });
    if (maxUsage && totalUsed >= maxUsage) throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon use limit exceeded');

    if (customer && maxUsagePerUser) {
      const userUsed = await orderRepository.count({
        where: {
          coupon: coupon.id as any,
          customer: { id: customer } as any,
        },
      });

      if (maxUsagePerUser && userUsed >= maxUsagePerUser) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Coupon user limit exceeded');
      }
    }
  }
  return coupon;
};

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
