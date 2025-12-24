const { status: httpStatus } = require('http-status');
const configService = require('../services/config.service');
const catchAsync = require('../utils/catchAsync');

const createConfig = catchAsync(async (req, res) => {
  const config = await configService.createConfig({
    ...req.body,
    createdBy: req.user.id,
  });

  res.status(httpStatus.CREATED).send({ data: config, message: 'config created' });
});

const getConfig = catchAsync(async (req, res) => {
  const config = await configService.getConfig();
  if (!config) {
    res.send({ data: {}, message: 'config detail' });
  }
  res.send({ data: config, message: 'config detail' });
});

module.exports = {
  createConfig,
  getConfig,
};
