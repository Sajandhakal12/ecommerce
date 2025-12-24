const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const pg = require('pg');
const bcrypt = require('bcryptjs');

const connectionString = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

// 1. Create the base instance
const basePrisma =
  global.prisma ||
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  global.prisma = basePrisma;
}

// 3. Create the extended client
const prisma = basePrisma.$extends({
  query: {
    users: {
      async create({ args, query }) {
        if (args.data.password) {
          args.data.password = await bcrypt.hash(args.data.password, 8);
        }
        return query(args);
      },
      async update({ args, query }) {
        if (args.data.password) {
          args.data.password = await bcrypt.hash(args.data.password, 8);
        }
        return query(args);
      },
      async upsert({ args, query }) {
        if (args.create.password) {
          args.create.password = await bcrypt.hash(args.create.password, 8);
        }
        if (args.update.password) {
          args.update.password = await bcrypt.hash(args.update.password, 8);
        }
        return query(args);
      },
    },
  },
});

module.exports = prisma;
