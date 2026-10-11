import 'dotenv/config';
import express from 'express';
import Redis from 'ioredis';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Redis connection
const redis = new Redis(
  process.env.REDIS_URL || 'redis://localhost:6379',
  {
    lazyConnect: true,
    maxRetriesPerRequest: 1,
    retryStrategy: (times) => Math.min(times * 500, 3000)
  }
);

redis.on('connect', () => {
  console.log('Redis connected');
});

redis.on('error', (error) => {
  console.error('Redis error:', error.message);
});

// MongoDB connection
const mongoUrl =
  process.env.MONGO_URL ||
  'mongodb://localhost:27017/surya_redis';

async function connectMongo() {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(mongoUrl);
    console.log('MongoDB connected');
  }
}

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'Redis and MongoDB API',
    endpoints: ['/redis', '/mongo', '/health']
  });
});

// Redis health check
app.get('/redis', async (req, res) => {
  try {
    if (redis.status === 'wait') {
      await redis.connect();
    }

    const reply = await redis.ping();

    res.json({
      status: 'success',
      redis: reply
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: 'Redis connection failed'
    });
  }
});

// MongoDB health check
app.get('/mongo', async (req, res) => {
  try {
    await connectMongo();

    res.json({
      status: 'success',
      mongo: 'connected',
      database: mongoose.connection.name
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: 'MongoDB connection failed'
    });
  }
});

// Combined health check
app.get('/health', async (req, res) => {
  const result = {
    express: 'running',
    redis: 'unknown',
    mongo: 'unknown'
  };

  try {
    if (redis.status === 'wait') {
      await redis.connect();
    }

    result.redis = (await redis.ping()) === 'PONG'
      ? 'connected'
      : 'unhealthy';
  } catch {
    result.redis = 'disconnected';
  }

  try {
    await connectMongo();
    await mongoose.connection.db.admin().ping();
    result.mongo = 'connected';
  } catch {
    result.mongo = 'disconnected';
  }

  const healthy =
    result.redis === 'connected' &&
    result.mongo === 'connected';

  res.status(healthy ? 200 : 503).json(result);
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// Graceful shutdown
async function shutdown() {
  console.log('Shutting down...');

  server.close();

  await Promise.allSettled([
    redis.quit(),
    mongoose.disconnect()
  ]);

  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
