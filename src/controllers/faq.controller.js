const { status: httpStatus } = require('http-status');
const redisClient = require('../redis-client');
const faqService = require('../services/faq.service');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const invalidateCache = require('../utils/invalidateCache');
const pick = require('../utils/pick');

const getFaqs = catchAsync(async (req, res) => {
  const filter = pick(req.query, ['name']);
  if (filter.name) {
    filter.name = { contains: filter.name, mode: 'insensitive' };
  }

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  options.modelName = 'faq';
  const result = await faqService.getFaqs(filter, options);

  res.send({ data: result, message: 'faq lists' });
});

const createFaq = catchAsync(async (req, res) => {
  const result = await faqService.createFaq({
    ...req.body,
    createdBy: req.user.id,
    updatedBy: req.user.id,
  });
  await invalidateCache('faq_*');
  res.status(httpStatus.CREATED).send({ data: result, message: 'faq created' });
});

const getFaq = catchAsync(async (req, res) => {
  const cacheKey = `faq_${req.params.id}`;

  // Try to get from cache first
  const cached = await redisClient.get(cacheKey);
  if (cached) {
    return res.send({ data: JSON.parse(cached), message: 'faq detail (cached)' });
  }

  const result = await faqService.getFaqById(req.params.id);
  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'faq not found!');
  }

  await redisClient.set(cacheKey, JSON.stringify(result), 'EX', 60);
  res.send({ data: result, message: 'faq detail' });
});

const updateFaq = catchAsync(async (req, res) => {
  const result = await faqService.updateFaqById(req.params.id, {
    ...req.body,
    updatedBy: req.user.id,
  });
  await invalidateCache('faq_*');
  res.send({ data: result, message: 'faq updated' });
});

const deleteFaq = catchAsync(async (req, res) => {
  await faqService.deleteFaqById(req.params.id);
  await invalidateCache('faq_*');
  res.status(httpStatus.NO_CONTENT).send();
});

module.exports = {
  getFaqs,
  createFaq,
  getFaq,
  updateFaq,
  deleteFaq,
};
