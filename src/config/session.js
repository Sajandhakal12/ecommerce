const redisClient = require('../redis-client'); // The file we just created
const { RedisStore } = require('connect-redis');

const store = new RedisStore({
  client: redisClient,
  prefix: 'geeta:',
});

// Session configuration
const sessionConfig = {
  store,
  name: 'geeta_session',
  secret: process.env.SESSION_SECRET || 'fallback-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
  },
};

module.exports = sessionConfig;
