"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const area_route_1 = __importDefault(require("./area.route"));
const attribute_route_1 = __importDefault(require("./attribute.route"));
const auth_route_1 = __importDefault(require("./auth.route"));
const blog_route_1 = __importDefault(require("./blog.route"));
const brand_route_1 = __importDefault(require("./brand.route"));
const cart_route_1 = __importDefault(require("./cart.route"));
const category_route_1 = __importDefault(require("./category.route"));
const city_route_1 = __importDefault(require("./city.route"));
const collection_route_1 = __importDefault(require("./collection.route"));
const config_route_1 = __importDefault(require("./config.route"));
const coupon_route_1 = __importDefault(require("./coupon.route"));
const dashboard_route_1 = __importDefault(require("./dashboard.route"));
const docs_route_1 = __importDefault(require("./docs.route"));
const email_route_1 = __importDefault(require("./email.route"));
const faq_route_1 = __importDefault(require("./faq.route"));
const fileupload_route_1 = __importDefault(require("./fileupload.route"));
const menu_route_1 = __importDefault(require("./menu.route"));
const order_route_1 = __importDefault(require("./order.route"));
const page_route_1 = __importDefault(require("./page.route"));
const privacyPolicy_route_1 = __importDefault(require("./privacyPolicy.route"));
const product_route_1 = __importDefault(require("./product.route"));
const question_route_1 = __importDefault(require("./question.route"));
const review_route_1 = __importDefault(require("./review.route"));
const testimonial_route_1 = __importDefault(require("./testimonial.route"));
const user_route_1 = __importDefault(require("./user.route"));
const vendor_route_1 = __importDefault(require("./vendor.route"));
const wishList_route_1 = __importDefault(require("./wishList.route"));
const router = express_1.default.Router();
const defaultRoutes = [
    {
        path: '/auth',
        route: auth_route_1.default,
    },
    {
        path: '/users',
        route: user_route_1.default,
    },
    {
        path: '/category',
        route: category_route_1.default,
    },
    {
        path: '/faq',
        route: faq_route_1.default,
    },
    {
        path: '/attribute',
        route: attribute_route_1.default,
    },
    {
        path: '/brand',
        route: brand_route_1.default,
    },
    {
        path: '/vendor',
        route: vendor_route_1.default,
    },
    {
        path: '/product',
        route: product_route_1.default,
    },
    {
        path: '/menu',
        route: menu_route_1.default,
    },
    {
        path: '/blog',
        route: blog_route_1.default,
    },
    {
        path: '/testimonial',
        route: testimonial_route_1.default,
    },
    {
        path: '/question',
        route: question_route_1.default,
    },
    {
        path: '/cart',
        route: cart_route_1.default,
    },
    {
        path: '/file',
        route: fileupload_route_1.default,
    },
    {
        path: '/privacyPolicy',
        route: privacyPolicy_route_1.default,
    },
    {
        path: '/wishlist',
        route: wishList_route_1.default,
    },
    {
        path: '/collection',
        route: collection_route_1.default,
    },
    {
        path: '/order',
        route: order_route_1.default,
    },
    {
        path: '/review',
        route: review_route_1.default,
    },
    {
        path: '/config',
        route: config_route_1.default,
    },
    {
        path: '/page',
        route: page_route_1.default,
    },
    {
        path: '/coupon',
        route: coupon_route_1.default,
    },
    {
        path: '/dashboard',
        route: dashboard_route_1.default,
    },
    {
        path: '/email',
        route: email_route_1.default,
    },
    {
        path: '/area',
        route: area_route_1.default,
    },
    {
        path: '/city',
        route: city_route_1.default,
    },
];
const devRoutes = [
    // routes available only in development mode
    {
        path: '/docs',
        route: docs_route_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
/* istanbul ignore next */
// if (config.env === 'development') {
devRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
// }
exports.default = router;
//# sourceMappingURL=index.js.map