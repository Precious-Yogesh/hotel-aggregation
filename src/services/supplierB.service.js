const hotels = [
    {
        hotelId: "b1",
        name: "Holtin",
        price: 5340,
        city: "delhi",
        commissionPct: 20
    },
    {
        hotelId: "b2",
        name: "Radison",
        price: 6500,
        city: "delhi",
        commissionPct: 12
    },
    {
        hotelId: "b3",
        name: "The Grand",
        price: 4500,
        city: "delhi",
        commissionPct: 18
    },
    {
        hotelId: "b4",
        name: "ITC Maurya",
        price: 11500,
        city: "delhi",
        commissionPct: 17
    },
    {
        hotelId: "b5",
        name: "The Lalit",
        price: 7800,
        city: "delhi",
        commissionPct: 15
    },
    {
        hotelId: "b6",
        name: "Le Meridien",
        price: 8900,
        city: "delhi",
        commissionPct: 19
    },
    {
        hotelId: "b7",
        name: "Hotel Royal",
        price: 3500,
        city: "delhi",
        commissionPct: 13
    },
    {
        hotelId: "b8",
        name: "Hyatt Regency",
        price: 10500,
        city: "delhi",
        commissionPct: 21
    },
    {
        hotelId: "b9",
        name: "Park Plaza",
        price: 6200,
        city: "delhi",
        commissionPct: 14
    },
    {
        hotelId: "b10",
        name: "Holiday Inn",
        price: 6900,
        city: "delhi",
        commissionPct: 16
    },
    {
        hotelId: "b11",
        name: "Hotel Green Valley",
        price: 4200,
        city: "delhi",
        commissionPct: 10
    },
    {
        hotelId: "b12",
        name: "Hotel Blue Moon",
        price: 5500,
        city: "delhi",
        commissionPct: 11
    },
    {
        hotelId: "b13",
        name: "Taj Lands End",
        price: 11500,
        city: "mumbai",
        commissionPct: 20
    },
    {
        hotelId: "b14",
        name: "The Oberoi",
        price: 15500,
        city: "mumbai",
        commissionPct: 16
    },
    {
        hotelId: "b15",
        name: "Trident Hotel",
        price: 9000,
        city: "mumbai",
        commissionPct: 18
    },
    {
        hotelId: "b16",
        name: "Hotel Marine View",
        price: 4200,
        city: "mumbai",
        commissionPct: 11
    },
    {
        hotelId: "b17",
        name: "Taj MG Road",
        price: 10500,
        city: "bangalore",
        commissionPct: 19
    },
    {
        hotelId: "b18",
        name: "ITC Gardenia",
        price: 13500,
        city: "bangalore",
        commissionPct: 20
    },
    {
        hotelId: "b19",
        name: "The Chancery",
        price: 5800,
        city: "bangalore",
        commissionPct: 15
    },
    {
        hotelId: "b20",
        name: "Hotel Silicon Valley",
        price: 4000,
        city: "bangalore",
        commissionPct: 12
    },
    {
        hotelId: "b21",
        name: "Taj Krishna",
        price: 9800,
        city: "hyderabad",
        commissionPct: 19
    },
    {
        hotelId: "b22",
        name: "Novotel Hyderabad",
        price: 9500,
        city: "hyderabad",
        commissionPct: 17
    },
    {
        hotelId: "b23",
        name: "The Park Hyderabad",
        price: 8000,
        city: "hyderabad",
        commissionPct: 18
    },
    {
        hotelId: "b24",
        name: "Hotel Deccan",
        price: 3200,
        city: "hyderabad",
        commissionPct: 11
    },
    {
        hotelId: "b25",
        name: "Rambagh Palace",
        price: 24000,
        city: "jaipur",
        commissionPct: 22
    },
    {
        hotelId: "b26",
        name: "ITC Rajputana",
        price: 10500,
        city: "jaipur",
        commissionPct: 18
    },
    {
        hotelId: "b27",
        name: "Holiday Inn Jaipur",
        price: 6200,
        city: "jaipur",
        commissionPct: 15
    },
    {
        hotelId: "b28",
        name: "Hotel Pink Garden",
        price: 2600,
        city: "jaipur",
        commissionPct: 10
    },
    {
        hotelId: "b29",
        name: "JW Marriott Pune",
        price: 12500,
        city: "pune",
        commissionPct: 20
    },
    {
        hotelId: "b30",
        name: "Hyatt Pune",
        price: 10000,
        city: "pune",
        commissionPct: 17
    },
    {
        hotelId: "b31",
        name: "Lemon Tree Pune",
        price: 5200,
        city: "pune",
        commissionPct: 15
    },
    {
        hotelId: "b32",
        name: "Hotel Grand Residency",
        price: 3500,
        city: "pune",
        commissionPct: 12
    },
    {
        hotelId: "b33",
        name: "ITC Grand Chola",
        price: 15000,
        city: "chennai",
        commissionPct: 22
    },
    {
        hotelId: "b34",
        name: "Taj Coromandel",
        price: 12500,
        city: "chennai",
        commissionPct: 19
    },
    {
        hotelId: "b35",
        name: "The Residency",
        price: 5700,
        city: "chennai",
        commissionPct: 16
    },
    {
        hotelId: "b36",
        name: "Hotel Chennai Central",
        price: 2800,
        city: "chennai",
        commissionPct: 10
    }
];

exports.getHotels = (city) => {
    if (city) {
        return hotels.filter((hotel) => hotel.city.toLowerCase() === city.toLowerCase());
    } else {
        return hotels;
    }
};