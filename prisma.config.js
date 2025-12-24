const { defineConfig } = require('@prisma/config');
const configs = require('./src/config/config');

module.exports = defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'node prisma/seed.js',
  },
  datasource: {
    url: configs.postgres.url,
  },
});
