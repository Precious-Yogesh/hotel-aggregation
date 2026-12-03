const hotelService = require('../services/hotel.service');
const response = require('../utils/response');

exports.getHotels = async (req, res, next) => {
    try {
        const { city, minPrice, maxPrice } = req.query;
        const min = minPrice !== undefined ? Number(minPrice) : undefined;
        const max = maxPrice !== undefined ? Number(maxPrice) : undefined;
        const hotels = await hotelService.getHotels(city, min, max);

        return response.success(res, hotels, 'Hotels fetched successfully', 200);
    } catch (error) {
        next(error);
    }
};