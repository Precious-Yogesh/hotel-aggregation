const response = require('../utils/response');

exports.validateHotelQuery = (req, res, next) => {
    const { city, minPrice, maxPrice } = req.query;
    if (!city || !city.trim()) {
        return response.error(res, 'City is required', 400);
    }
    if (minPrice !== undefined && (!Number.isFinite(Number(minPrice)) || Number(minPrice) < 0)) {
        return response.error(res, 'Invalid minPrice', 400);
    }

    if (maxPrice !== undefined && (!Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0)) {
        return response.error(res, 'Invalid maxPrice', 400);
    }

    if (minPrice !== undefined && maxPrice !== undefined && Number(minPrice) > Number(maxPrice)) {
        return response.error(res, 'minPrice cannot be greater than maxPrice', 400);
    }
    next();
};