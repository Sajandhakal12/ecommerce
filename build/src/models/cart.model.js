const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');
const cartSchema = mongoose.Schema({
    cartItems: [
        {
            qty: { type: Number, required: true },
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
        },
    ],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, {
    timestamps: true,
});
// add plugin that converts mongoose to json
cartSchema.plugin(toJSON);
cartSchema.plugin(paginate);
/**
 * @typedef Cart
 */
const Cart = mongoose.model('Cart', cartSchema);
module.exports = Cart;
//# sourceMappingURL=cart.model.js.map