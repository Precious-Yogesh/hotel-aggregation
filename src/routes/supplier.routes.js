const router = require('express').Router();
const suppliercontroller = require('../controllers/supplier.controller')

router.get('/supplierA/hotels', suppliercontroller.getSupplierAHotels);
router.get('/supplierB/hotels', suppliercontroller.getSupplierBHotels);

module.exports = router;