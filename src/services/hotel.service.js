const redisService = require('./redis.service');
const { executeHotelWorkflow } = require('../config/temporal');

exports.getHotels = async (city, minPrice, maxPrice) => {
    const normalizedCity = city.trim().toLowerCase();
    const cacheKey = `hotels:${normalizedCity}:min:${minPrice ?? 'all'}:max:${maxPrice ?? 'all'}`;
    try {
        const cachedHotels = await redisService.get(cacheKey);
        if (cachedHotels !== null) {
            console.log('Redis Cache HIT:', cacheKey);
            return cachedHotels;
        }
        console.log('Redis Cache MISS:', cacheKey);
    } catch (error) {
        console.error('Redis GET Error:', error.message);
    }
    const hotels = await executeHotelWorkflow({
        city,
        minPrice,
        maxPrice
    });
    try {
        await redisService.set(cacheKey, hotels, 300);
        console.log('Redis Cache STORED:', cacheKey);
    } catch (error) {
        console.error('Redis SET Error:', error.message);
    }
    return hotels;
};