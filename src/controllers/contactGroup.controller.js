const { status: httpStatus } = require('http-status');
const redisClient = require('../redis-client');
const contactGroupService = require('../services/contactGroup.service');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const invalidateCache = require('../utils/invalidateCache');
const pick = require('../utils/pick');

const getContactGroups = catchAsync(async (req, res) => {
  // Adjust filters based on Prisma syntax (contains/mode)
  const filter = pick(req.query, ['name']);
  if (filter.name) {
    filter.name = { contains: filter.name, mode: 'insensitive' };
  }

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  options.modelName = 'contactGroup';
  const result = await contactGroupService.getContactGroups(filter, options);

  res.send({ data: result, message: 'contactGroup lists' });
});

const createContactGroup = catchAsync(async (req, res) => {
  const result = await contactGroupService.createContactGroup({
    ...req.body,
    createdBy: req.user.id,
    updatedBy: req.user.id,
  });
  await invalidateCache('contactGroup_*');
  res.status(httpStatus.CREATED).send({ data: result, message: 'contactGroup created' });
});

const getContactGroup = catchAsync(async (req, res) => {
  const cacheKey = `contactGroup_${req.params.id}`;

  // Try to get from cache first
  const cached = await redisClient.get(cacheKey);
  if (cached) {
    return res.send({ data: JSON.parse(cached), message: 'contactGroup detail (cached)' });
  }

  const result = await contactGroupService.getContactGroupById(req.params.id);
  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'contactGroup not found!');
  }

  await redisClient.set(cacheKey, JSON.stringify(result), 'EX', 60);
  res.send({ data: result, message: 'contactGroup detail' });
});

const updateContactGroup = catchAsync(async (req, res) => {
  const result = await contactGroupService.updateContactGroupById(req.params.id, {
    ...req.body,
    updatedBy: req.user.id,
  });
  await invalidateCache('contactGroup_*');
  res.send({ data: result, message: 'contactGroup updated' });
});

const deleteContactGroup = catchAsync(async (req, res) => {
  await contactGroupService.deleteContactGroupById(req.params.id);
  await invalidateCache('contactGroup_*');
  res.status(httpStatus.NO_CONTENT).send();
});

module.exports = {
  getContactGroups,
  createContactGroup,
  getContactGroup,
  updateContactGroup,
  deleteContactGroup,
};
