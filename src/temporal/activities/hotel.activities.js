const supplierA = require('../../services/supplierA.service');
const supplierB = require('../../services/supplierB.service');

exports.fetchSupplierAHotels = async (city) => {
    console.log(`Fetching hotels from Supplier A: ${city}`);
    return supplierA.getHotels(city);
};

exports.fetchSupplierBHotels = async (city) => {
    console.log(`Fetching hotels from Supplier B: ${city}`);
    return supplierB.getHotels(city);
};