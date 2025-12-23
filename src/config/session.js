import "dotenv/config";
import Redis from "ioredis";

// Initialize Redis client
export const redis = new Redis(
  process.env.REDIS_URL || "redis://localhost:6379"
);

// Session configuration
export const sessionConfig = {
  store: new RedisStore({
    client: redis,
    prefix: "sess:",
  }),
  name: "geeta_session",
  secret: process.env.SESSION_SECRET || "fallback-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
  },
};

export default sessionConfig;
