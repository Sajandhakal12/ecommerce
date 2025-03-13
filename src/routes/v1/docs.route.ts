import express from 'express';
import swaggerJsdoc, { RequestBody, Responses } from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import swaggerDefinition from '../../docs/swaggerDef';

const router = express.Router();

const specs = swaggerJsdoc({
  swaggerDefinition,
  apis: ['src/docs/*.yml', 'src/routes/v1/*.ts'],
});

router.use('/', swaggerUi.serve);
router.get(
  '/',
  swaggerUi.setup(specs, {
    swaggerOptions: {
      persistAuthorization: true,

      requestInterceptor: (req: RequestBody) => {
        if (req.url.includes('/auth/login')) {
          req.responseInterceptor = (res: Responses) => {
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

export default router;
