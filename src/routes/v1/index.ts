import express from 'express';
import areaRoute from './area.route';
import attributeRoute from './attribute.route';
import authRoute from './auth.route';
import blogRoute from './blog.route';
import brandRoute from './brand.route';
import cartRoute from './cart.route';
import categoryRoute from './category.route';
import cityRoute from './city.route';
import collectionRoute from './collection.route';
import configRoute from './config.route';
import couponRoute from './coupon.route';
import dashboardRoute from './dashboard.route';
import docsRoute from './docs.route';
import emailRoute from './email.route';
import faqRoute from './faq.route';
import fileUploadRoute from './fileupload.route';
import menuRoute from './menu.route';
import orderRoute from './order.route';
import pageRoute from './page.route';
import privacyPolicyRoute from './privacyPolicy.route';
import productRoute from './product.route';
import questionRoute from './question.route';
import reviewRoute from './review.route';
import testimonialRoute from './testimonial.route';
import userRoute from './user.route';
import vendorRoute from './vendor.route';
import wishListRoute from './wishList.route';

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
  {
    path: '/area',
    route: areaRoute,
  },
  {
    path: '/city',
    route: cityRoute,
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
