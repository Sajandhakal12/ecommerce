module.exports = {
  customer: { type: 'Number', isRequired: true },
  paymentStatus: { type: 'String', isRequired: true },
  amount: { type: 'Number', isRequired: true },
  paidTotal: { type: 'Number', isRequired: true },
  paymentGateway: { type: 'String', isRequired: true },
  coupon: { type: 'Number' },
  shop: { type: 'Number' },
  discount: { type: 'Number' },
  deliveryFee: { type: 'Number' },
  products: { type: 'Array' },
  billingAddress: { type: 'String' },
};
