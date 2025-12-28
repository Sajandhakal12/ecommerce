const express = require('express');
const authRoute = require('./auth.route');
const configRoute = require('./config.route');
const docsRoute = require('./docs.route');
const faqRoute = require('./faq.route');
const contactGroupRoute = require('./contactGroup.route');
const fileUploadRoute = require('./fileupload.route');
const userRoute = require('./user.route');
const config = require('../../config/config');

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
    path: '/contactGroup',
    route: contactGroupRoute,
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

console.log(config);

/* istanbul ignore next */
if (config.env === 'development') {
  devRoutes.forEach((route) => {
    router.use(route.path, route.route);
  });
}

module.exports = router;
