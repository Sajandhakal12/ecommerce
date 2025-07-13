import { version } from '../../package.json';
import config from '../config/config';

const swaggerDef = {
  openapi: '3.0.0',
  info: {
    title: 'Avatar tech API documentation',
    version,
  },
  servers: [
    {
      url: `https://avatartechsolutions.com/v1`,
    },
    {
      url: `http://localhost:${config.port}/v1`,
    },
  ],
};

export default swaggerDef;
