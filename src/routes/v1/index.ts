import express from 'express';
import authRoute from './auth.route';
import userRoute from './user.route';
import docsRoute from './docs.route';
import categoryRoute from './category.route';
import faqRoute from './faq.route';
import attributeRoute from './attribute.route';
import brandRoute from './brand.route';
import vendorRoute from './vendor.route';
import productRoute from './product.route';
import menuRoute from './menu.route';
import blogRoute from './blog.route';
import testimonialRoute from './testimonial.route';
import questionRoute from './question.route';
import cartRoute from './cart.route';
import fileUploadRoute from './fileupload.route';
import privacyPolicyRoute from './privacyPolicy.route';
import wishListRoute from './wishList.route';
import collectionRoute from './collection.route';
import orderRoute from './order.route';
import reviewRoute from './review.route';
import configRoute from './config.route';
import pageRoute from './page.route';
import couponRoute from './coupon.route';
import dashboardRoute from './dashboard.route';
import emailRoute from './email.route';

const router = express.Router();

const defaultRoutes = [
  {
    path: '/auth',
    route: authRoute,
  },
  {
    path: '/users',
    route: userRoute,
  },
  {
    path: '/category',
    route: categoryRoute,
  },
  {
    path: '/faq',
    route: faqRoute,
  },
  {
    path: '/attribute',
    route: attributeRoute,
  },
  {
    path: '/brand',
    route: brandRoute,
  },
  {
    path: '/vendor',
    route: vendorRoute,
  },
  {
    path: '/product',
    route: productRoute,
  },
  {
    path: '/menu',
    route: menuRoute,
  },
  {
    path: '/blog',
    route: blogRoute,
  },
  {
    path: '/testimonial',
    route: testimonialRoute,
  },
  {
    path: '/question',
    route: questionRoute,
  },
  {
    path: '/cart',
    route: cartRoute,
  },
  {
    path: '/file',
    route: fileUploadRoute,
  },
  {
    path: '/privacyPolicy',
    route: privacyPolicyRoute,
  },
  {
    path: '/wishlist',
    route: wishListRoute,
  },
  {
    path: '/collection',
    route: collectionRoute,
  },
  {
    path: '/order',
    route: orderRoute,
  },
  {
    path: '/review',
    route: reviewRoute,
  },
  {
    path: '/config',
    route: configRoute,
  },
  {
    path: '/page',
    route: pageRoute,
  },
  {
    path: '/coupon',
    route: couponRoute,
  },
  {
    path: '/dashboard',
    route: dashboardRoute,
  },
  {
    path: '/email',
    route: emailRoute,
  },
];

const devRoutes = [
  // routes available only in development mode
  {
    path: '/docs',
    route: docsRoute,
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

export default router;
