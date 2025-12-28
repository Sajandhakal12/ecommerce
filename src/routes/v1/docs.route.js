const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const swaggerDefinition = require('../../docs/swaggerDef');

const router = express.Router();

const specs = swaggerJsdoc({
  swaggerDefinition,
  apis: ['src/docs/*.yml', 'src/routes/v1/*.js', 'src/docs/*.js'],
});

router.use('/', swaggerUi.serve);
router.get(
  '/',
  swaggerUi.setup(specs, {
    swaggerOptions: {
      persistAuthorization: true,

      requestInterceptor: (req) => {
        if (req.url.includes('/auth/login')) {
          req.responseInterceptor = (res) => {
            try {
              const token = res.body?.tokens?.access?.token;
              if (token) {
                const authorization = {
                  bearerAuth: {
                    name: 'bearerAuth',
                    schema: {
                      type: 'http',
                      scheme: 'bearer',
                      bearerFormat: 'JWT',
                    },
                    value: token,
                  },
                };
                window.localStorage.setItem('authorized', JSON.stringify(authorization));
                // @ts-ignore
                ui.preauthorizeApiKey('bearerAuth', token);
              }
            } catch (e) {
              console.error('Error setting JWT token:', e);
            }
            return res;
          };
        }
        return req;
      },
    },
  }),
);

module.exports = router;
