const { status: httpStatus } = require('http-status');
const redisClient = require('../redis-client');
const faqService = require('../services/faq.service');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const invalidateCache = require('../utils/invalidateCache');
const pick = require('../utils/pick');

const getFaqs = catchAsync(async (req, res) => {
  const filter = pick(req.query, ['name', 'type']);
  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  }
  if (filter.type === 'published') {
    filter.isPublished = true;
  } else if (filter.type === 'unpublished') {
    filter.isPublished = false;
  }
  delete filter.type;
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  const cacheKey = 'faq_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
  const cachedResult = await redisClient.get(cacheKey);
  if (cachedResult) {
    const result = JSON.parse(cachedResult);
    res.send({ data: result, message: 'faq lists', cache: true });
    return;
  } else {
    const result = await faqService.getFaqs(filter, options);
    await redisClient.set(cacheKey, JSON.stringify(result), { EX: 60 });
    res.send({ data: result, message: 'faq lists' });
  }
});

const createFaq = catchAsync(async (req, res) => {
  const faq = await faqService.createFaq({
    ...req.body,
    createdBy: req.user.id,
  });
  // invalidate cache
  await invalidateCache('faq_*');

  res.status(httpStatus.CREATED).send({ data: faq, message: 'faq created' });
});

const getFaq = catchAsync(async (req, res) => {
  const faq = await faqService.getFaqById(parseInt(req.params.id));
  if (!faq) {
    throw new ApiError(httpStatus.NOT_FOUND, 'faq not found!');
  }
  res.send({ data: faq, message: 'faq detail' });
});

const updateFaq = catchAsync(async (req, res) => {
  const faq = await faqService.updateFaqById(parseInt(req.params.id), {
    ...req.body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  await invalidateCache('faq_*');
  res.send({ data: faq, message: 'faq updated' });
});

const deleteFaq = catchAsync(async (req, res) => {
  await faqService.deleteFaqById(parseInt(req.params.id));
  // invalidate cache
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
