const { redis } = require('../config/redis');

exports.get = async (key) => {
    const value = await redis.get(key);

    return value ? JSON.parse(value) : null;
};

exports.set = async (key, value, ttl = 300) => {
    await redis.set(
        key,
        JSON.stringify(value),
        'EX',
        ttl
    );

    return true;
};

exports.delete = async (key) => {
    return redis.del(key);
};

exports.clear = async () => {
    return redis.flushdb();
};