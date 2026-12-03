const hotels = [
    {
        hotelId: "a1",
        name: "Holtin",
        price: 6000,
        city: "delhi",
        commissionPct: 10
    },
    {
        hotelId: "a2",
        name: "Radison",
        price: 5900,
        city: "delhi",
        commissionPct: 13
    },
    {
        hotelId: "a3",
        name: "Taj Hotel",
        price: 8500,
        city: "delhi",
        commissionPct: 15
    },
    {
        hotelId: "a4",
        name: "The Grand",
        price: 4800,
        city: "delhi",
        commissionPct: 12
    },
    {
        hotelId: "a5",
        name: "ITC Maurya",
        price: 12000,
        city: "delhi",
        commissionPct: 18
    },
    {
        hotelId: "a6",
        name: "The Lalit",
        price: 7500,
        city: "delhi",
        commissionPct: 14
    },
    {
        hotelId: "a7",
        name: "Le Meridien",
        price: 9500,
        city: "delhi",
        commissionPct: 16
    },
    {
        hotelId: "a8",
        name: "Hotel Royal",
        price: 3200,
        city: "delhi",
        commissionPct: 10
    },
    {
        hotelId: "a9",
        name: "Hyatt Regency",
        price: 11000,
        city: "delhi",
        commissionPct: 20
    },
    {
        hotelId: "a10",
        name: "Park Plaza",
        price: 6800,
        city: "delhi",
        commissionPct: 12
    },
    {
        hotelId: "a11",
        name: "Holiday Inn",
        price: 7200,
        city: "delhi",
        commissionPct: 15
    },
    {
        hotelId: "a12",
        name: "Hotel Sunrise",
        price: 2800,
        city: "delhi",
        commissionPct: 8
    },
    {
        hotelId: "a13",
        name: "Taj Lands End",
        price: 12500,
        city: "mumbai",
        commissionPct: 15
    },
    {
        hotelId: "a14",
        name: "The Oberoi",
        price: 15000,
        city: "mumbai",
        commissionPct: 18
    },
    {
        hotelId: "a15",
        name: "Trident Hotel",
        price: 9500,
        city: "mumbai",
        commissionPct: 12
    },
    {
        hotelId: "a16",
        name: "Hotel Sea Palace",
        price: 4500,
        city: "mumbai",
        commissionPct: 10
    },
    {
        hotelId: "a17",
        name: "Taj MG Road",
        price: 11000,
        city: "bangalore",
        commissionPct: 15
    },
    {
        hotelId: "a18",
        name: "ITC Gardenia",
        price: 14000,
        city: "bangalore",
        commissionPct: 18
    },
    {
        hotelId: "a19",
        name: "The Chancery",
        price: 5500,
        city: "bangalore",
        commissionPct: 12
    },
    {
        hotelId: "a20",
        name: "Hotel Green Park",
        price: 3800,
        city: "bangalore",
        commissionPct: 10
    },
    {
        hotelId: "a21",
        name: "Taj Krishna",
        price: 10500,
        city: "hyderabad",
        commissionPct: 15
    },
    {
        hotelId: "a22",
        name: "Novotel Hyderabad",
        price: 9000,
        city: "hyderabad",
        commissionPct: 14
    },
    {
        hotelId: "a23",
        name: "The Park Hyderabad",
        price: 8500,
        city: "hyderabad",
        commissionPct: 13
    },
    {
        hotelId: "a24",
        name: "Hotel Royal Palace",
        price: 3500,
        city: "hyderabad",
        commissionPct: 10
    },
    {
        hotelId: "a25",
        name: "Rambagh Palace",
        price: 25000,
        city: "jaipur",
        commissionPct: 20
    },
    {
        hotelId: "a26",
        name: "ITC Rajputana",
        price: 10000,
        city: "jaipur",
        commissionPct: 16
    },
    {
        hotelId: "a27",
        name: "Holiday Inn Jaipur",
        price: 6500,
        city: "jaipur",
        commissionPct: 12
    },
    {
        hotelId: "a28",
        name: "Hotel Pink City",
        price: 2800,
        city: "jaipur",
        commissionPct: 8
    },
    {
        hotelId: "a29",
        name: "JW Marriott Pune",
        price: 13000,
        city: "pune",
        commissionPct: 18
    },
    {
        hotelId: "a30",
        name: "Hyatt Pune",
        price: 9500,
        city: "pune",
        commissionPct: 15
    },
    {
        hotelId: "a31",
        name: "Lemon Tree Pune",
        price: 5500,
        city: "pune",
        commissionPct: 12
    },
    {
        hotelId: "a32",
        name: "Hotel Comfort Inn",
        price: 3200,
        city: "pune",
        commissionPct: 10
    },
    {
        hotelId: "a33",
        name: "ITC Grand Chola",
        price: 16000,
        city: "chennai",
        commissionPct: 20
    },
    {
        hotelId: "a34",
        name: "Taj Coromandel",
        price: 12000,
        city: "chennai",
        commissionPct: 17
    },
    {
        hotelId: "a35",
        name: "The Residency",
        price: 6000,
        city: "chennai",
        commissionPct: 13
    },
    {
        hotelId: "a36",
        name: "Hotel Marina",
        price: 3000,
        city: "chennai",
        commissionPct: 9
    }
];

exports.getHotels = (city) => {
    if (city) {
        return hotels.filter((hotel) => hotel.city.toLowerCase() === city.toLowerCase());
    } else {
        return hotels;
    }

};