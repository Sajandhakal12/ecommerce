import app from './app.js';
import config from './config/config.js';
import logger from './config/logger.js';
import prisma from './config/prisma.js';

let server;

prisma
  .$connect()
  .then(() => {
    logger.info('Connected to DB');

    server = app.listen(config.port, () => {
      logger.info(`Listening to port ${config.port}`);
    });
  })
  .catch((err) => {
    console.error('Error during Data Source initialization:', err);
  });

const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.info('Server closed');
      prisma.$disconnect();
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error) => {
  logger.error(error);
  exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.on('SIGTERM', () => {
  logger.info('SIGTERM received');
  if (server) {
    server.close();
    prisma.$disconnect();
  }
});
