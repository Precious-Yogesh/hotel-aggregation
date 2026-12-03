const Redis = require('ioredis');
const redis = new Redis(
    process.env.REDIS_URL || 'redis://127.0.0.1:6379',
    {
        lazyConnect: true,
        maxRetriesPerRequest: 3,
        retryStrategy(times) {
            return Math.min(times * 500, 5000);
        }
    }
);

redis.on('connect', () => {
    console.log('Redis connected successfully');
});

redis.on('error', (error) => {
    console.error('Redis connection error:', error.message);
});

const connectRedis = async () => {
    if (redis.status === 'wait') {
        await redis.connect();
    }
};

module.exports = {
    redis,
    connectRedis
};