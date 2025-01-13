const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');
const productSchema = mongoose.Schema({
    //product module
    title: {
        type: String,
        trim: true,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },
    slug: {
        type: String,
        required: true,
    },
    brand: {
        type: String,
        // required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        // required: true
    },
    sold: {
        type: Number,
        default: 0,
    },
    discount: {
        type: Number,
    },
    images: {
        type: [String],
    },
    totalRatings: {
        type: Number,
        default: 0,
    },
    ratings: [
        {
            stars: Number,
            comment: String,
            postedBy: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },
        },
    ],
}, {
    timestamps: true,
});
// add plugin that converts mongoose to json
productSchema.plugin(toJSON);
productSchema.plugin(paginate);
/**
 * @typedef Product
 */
const Product = mongoose.model('Product', productSchema);
module.exports = Product;
//# sourceMappingURL=product.model.js.map