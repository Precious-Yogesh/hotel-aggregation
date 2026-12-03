const supplierA = require('./supplierA.service');
const supplierB = require('./supplierB.service');

exports.getHotels = async (city, minPrice, maxPrice) => {
    const [supplierAHotels, supplierBHotels] = await Promise.all([
        Promise.resolve(supplierA.getHotels(city)),
        Promise.resolve(supplierB.getHotels(city))
    ]);

    const supplierAData = supplierAHotels.map(hotel => ({ ...hotel, supplier: 'Supplier A' }));
    const supplierBData = supplierBHotels.map(hotel => ({ ...hotel, supplier: 'Supplier B' }));
    const allHotels = [...supplierAData, ...supplierBData];
    const hotelMap = new Map();

    allHotels.forEach((hotel) => {
        const key = hotel.name.trim().toLowerCase();
        const existingHotel = hotelMap.get(key);
        if (!existingHotel || hotel.price < existingHotel.price) {
            hotelMap.set(key, hotel);
        }
    });

    let hotels = Array.from(hotelMap.values());
    if (minPrice !== undefined) {
        hotels = hotels.filter(hotel => hotel.price >= minPrice);
    }
    if (maxPrice !== undefined) {
        hotels = hotels.filter(hotel => hotel.price <= maxPrice);
    }

    return hotels.map(({ hotelId, name, price, supplier, commissionPct }) => ({ name, price, supplier, commissionPct }));
};