module.exports = {
  code: { type: 'String', isRequired: true },
  discountAmount: { type: 'Number' },
  discountPercentage: { type: 'Number' },
  minPurchaseAmount: { type: 'Number' },
  maxUsage: { type: 'Number' },
  maxUsagePerUser: { type: 'Number' },
  expiresAt: { type: 'String' },
};
