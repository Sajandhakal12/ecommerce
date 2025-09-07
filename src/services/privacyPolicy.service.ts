import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { PrivacyPolicy } from '../entity';
import { IPrivacyPolicy, IPrivacyPolicyUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for privacyPolicy
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getPrivacyPolicys = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const privacyPolicyRepository = AppDataSource.getRepository(PrivacyPolicy);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [privacyPolicys, total] = await privacyPolicyRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
  });
  return {
    results: privacyPolicys,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a PrivacyPolicy
 * @param {Object} privacyPolicyBody
 * @returns {Promise<PrivacyPolicy>}
 */
const createPrivacyPolicy = async (privacyPolicyBody: IPrivacyPolicy): Promise<IPrivacyPolicy> => {
  const userRepository = AppDataSource.getRepository(PrivacyPolicy);
  const privacyPolicy = new PrivacyPolicy();
  Object.assign(privacyPolicy, privacyPolicyBody);
  await userRepository.save(privacyPolicy);
  return privacyPolicy;
};

/**
 * Get PrivacyPolicy by id
 * @param {ObjectId} id
 * @returns {Promise<PrivacyPolicy>}
 */
const getPrivacyPolicyById = async (id: number): Promise<PrivacyPolicy> => {
  const privacyPolicyRepository = AppDataSource.getRepository(PrivacyPolicy);
  const privacyPolicy = await privacyPolicyRepository.findOne({
    where: { id },
  });
  return privacyPolicy;
};

/**
 * Update PrivacyPolicy by id
 * @param {ObjectId} PrivacyPolicyId
 * @param {Object} updateBody
 * @returns {Promise<PrivacyPolicy>}
 */
const updatePrivacyPolicyById = async (
  privacyPolicyId: number,
  updateBody: IPrivacyPolicyUpdate,
): Promise<IPrivacyPolicy> => {
  const privacyPolicyRepository = AppDataSource.getRepository(PrivacyPolicy);
  const privacyPolicy = await privacyPolicyRepository.findOne({
    where: { id: privacyPolicyId },
  });
  if (!privacyPolicy) {
    throw new ApiError(httpStatus.NOT_FOUND, 'PrivacyPolicy not found!');
  }
  Object.assign(privacyPolicy, updateBody);
  const savedprivacyPolicy = await privacyPolicyRepository.save(privacyPolicy);
  return savedprivacyPolicy;
};

/**
 * Delete privacyPolicy by id
 * @param {ObjectId} privacyPolicyId
 * @returns {Promise<ANM>}
 */
const deletePrivacyPolicyById = async (privacyPolicyId: number) => {
  const privacyPolicyRepository = AppDataSource.getRepository(PrivacyPolicy);
  const privacyPolicy = await privacyPolicyRepository.findOne({
    where: { id: privacyPolicyId },
  });
  if (!privacyPolicy) {
    throw new ApiError(httpStatus.NOT_FOUND, 'PrivacyPolicy not found');
  }
  await privacyPolicyRepository.remove(privacyPolicy);
  return privacyPolicy;
};

export default {
  getPrivacyPolicys,
  createPrivacyPolicy,
  getPrivacyPolicyById,
  updatePrivacyPolicyById,
  deletePrivacyPolicyById,
};
