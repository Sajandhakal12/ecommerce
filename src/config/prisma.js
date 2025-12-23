import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import pg from 'pg';
import { redis } from './session.js';

const connectionString = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

// Singleton pattern for JS
const prisma =
  global.prisma ||
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') global.prisma = prisma;

/**
 * Better approach: Manual Cache-Aside helper
 * Use this for high-traffic queries.
 */
export const fetchCached = async (key, ttl, cb) => {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const data = await cb();
  if (data) await redis.setex(key, ttl, JSON.stringify(data));
  return data;
};

export default prisma;
