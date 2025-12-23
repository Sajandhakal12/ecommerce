import express from 'express';
import authRoute from './auth.route.js';
import configRoute from './config.route.js';
import docsRoute from './docs.route.js';
import faqRoute from './faq.route.js';
import fileUploadRoute from './fileupload.route.js';
import userRoute from './user.route.js';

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
    path: '/faq',
    route: faqRoute,
  },
  {
    path: '/config',
    route: configRoute,
  },
  {
    path: '/file',
    route: fileUploadRoute,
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
if (config.env === 'development') {
  devRoutes.forEach((route) => {
    router.use(route.path, route.route);
  });
}

export default router;
