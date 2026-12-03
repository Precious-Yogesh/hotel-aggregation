const supplierA = require('../services/supplierA.service');
const supplierB = require('../services/supplierB.service');
const response = require('../utils/response');

exports.getSupplierAHotels = (req, res, next) => {
    try {
        const city = req.query.city;
        const hotels = supplierA.getHotels(city);
        return response.success(res, hotels, 'Supplier A hotels fetched successfully');
    } catch (error) {
        next(error);
    }
};

exports.getSupplierBHotels = (req, res, next) => {
    try {
        const city = req.query.city;
        const hotels = supplierB.getHotels(city);
        return response.success(res, hotels, 'Supplier B hotels fetched successfully');
    } catch (error) {
        next(error);
    }
};