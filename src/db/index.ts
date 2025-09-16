import 'reflect-metadata';
import { DataSource } from 'typeorm';

// entity imports
import Entities from '../entity';

import config from '../config/config';

const { postgres } = config;

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: postgres.host,
  port: Number(postgres.port),
  username: postgres.username,
  password: postgres.password,
  database: postgres.database,
  synchronize: true,
  logging: false,
  cache: {
    type: 'redis',
    options: {
      host: 'localhost',
      port: 6379,
      db: config.env === 'development' ? 2 : 3,
      password: config.env === 'dev' ? '' : `avataRR`,
    },
  },
  entities: [...Object.values(Entities)],
  migrations: process.env.NODE_ENV === 'dev' ? ['src/migration/**/*.ts'] : ['mainSrc/src/seeds/**/*.js'],
  // migrations: ['src/migration/**/*.ts'],
});
