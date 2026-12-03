const express = require('express');
const cors = require('cors');
const app = express();
const hotelRoutes = require('./routes/hotel.routes');
const supplierRoutes = require('./routes/supplier.routes');
const errorMiddleware = require('./middlewares/error.middleware');

app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Hotel Offer Orchestration API is running'
    });
});
app.use('/api/hotels', hotelRoutes);
app.use('/', supplierRoutes);
app.use(errorMiddleware);
module.exports = app;