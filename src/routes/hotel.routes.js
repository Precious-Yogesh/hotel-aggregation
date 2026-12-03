const router = require('express').Router();
const hotelController = require('../controllers/hotel.controller');
const hotelValidator = require('../validators/hotel.validator');

router.get('/', hotelValidator.validateHotelQuery, hotelController.getHotels);

module.exports = router;