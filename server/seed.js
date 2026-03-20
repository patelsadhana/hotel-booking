import 'dotenv/config';
import mongoose from 'mongoose';
import Hotel from './models/Hotel.js';
import Room from './models/Room.js';
import User from './models/User.js';

const seedData = async () => {
    try {
        const uri = process.env.MONGODB_URI.includes('?')
            ? process.env.MONGODB_URI.replace('?', 'hotel-booking?')
            : `${process.env.MONGODB_URI}/hotel-booking`;

        await mongoose.connect(uri);
        console.log("Database Connected for seeding...");

        // 1. Create a dummy owner if none exists
        let owner = await User.findOne({ role: 'hotelOwner' });
        if (!owner) {
            owner = await User.create({
                _id: 'user_seed_owner_123',
                username: 'Global Hotels Ltd',
                email: 'owner@globalhotels.com',
                image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200',
                role: 'hotelOwner'
            });
            console.log("Created seed owner");
        }

        // 2. Sample Hotels (10+)
        const hotelsData = [
            {
                name: "The Grand Regency",
                address: "45 Luxury Blvd, Downtown",
                contact: "+1 234 567 8901",
                owner: owner._id,
                city: "New York",
                images: [
                    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200",
                    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1200",
                    "https://images.unsplash.com/photo-1455587734955-081b22074882?q=80&w=1200"
                ],
                description: "Experience unparalleled luxury in the heart of NYC with stunning skyline views."
            },
            {
                name: "Oceanic Resort & Spa",
                address: "101 Coastal Way",
                contact: "+1 987 654 3210",
                owner: owner._id,
                city: "Dubai",
                images: [
                    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200",
                    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200",
                    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1200"
                ],
                description: "A serene getaway with breathtaking ocean views and world-class spa facilities."
            },
            {
                name: "Green Valley Boutique",
                address: "12 Nature Path",
                contact: "+44 20 7123 4567",
                owner: owner._id,
                city: "London",
                images: [
                    "https://images.unsplash.com/photo-1587874380504-087ce0c08c7b?q=80&w=1200",
                    "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1200",
                    "https://images.unsplash.com/photo-1529290130-4ca3753253ae?q=80&w=1200"
                ],
                description: "Cozy and sustainable stay nestled in the green hills of the English countryside."
            },
            {
                name: "Skyline Heights Hotel",
                address: "Sky Tower, Level 50",
                contact: "+81 3 1234 5678",
                owner: owner._id,
                city: "Tokyo",
                images: [
                    "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1200",
                    "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1200",
                    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200"
                ],
                description: "Modern stay with the best skyline views and futuristic amenities."
            },
            {
                name: "Azure Bay Resort",
                address: "Private Island 7",
                contact: "+960 123 4567",
                owner: owner._id,
                city: "Maldives",
                images: [
                    "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200",
                    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200",
                    "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1200"
                ],
                description: "Luxury overwater villas with direct access to crystal clear turquoise waters."
            },
            {
                name: "Alpine Heritage Lodge",
                address: "Peak View Road 88",
                contact: "+41 44 123 4567",
                owner: owner._id,
                city: "Zermatt",
                images: [
                    "https://images.unsplash.com/photo-1568495248636-6432b97bd949?q=80&w=1200",
                    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200",
                    "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=1200"
                ],
                description: "Classic Swiss architecture meets modern comfort with direct Matterhorn views."
            },
            {
                name: "Sahara Sands Palace",
                address: "Oasis District, House 12",
                contact: "+212 524 123456",
                owner: owner._id,
                city: "Marrakech",
                images: [
                    "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200",
                    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200",
                    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1200"
                ],
                description: "A traditional riad transformed into a palace of luxury in the red city."
            },
            {
                name: "Victorian Elegance",
                address: "7 Royal Gardens",
                contact: "+33 1 23 45 67 89",
                owner: owner._id,
                city: "Paris",
                images: [
                    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200",
                    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1200",
                    "https://images.unsplash.com/photo-1549294413-26f195200c16?q=80&w=1200"
                ],
                description: "Elegant stay in a historic building near the Eiffel Tower and Louvre."
            },
            {
                name: "Tropical Paradise Villa",
                address: "Jungle Edge Way 4",
                contact: "+62 361 123456",
                owner: owner._id,
                city: "Bali",
                images: [
                    "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1200",
                    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
                    "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1200"
                ],
                description: "Escape to nature in our lush villas surrounded by tropical rainforests."
            },
            {
                name: "Nordic Light Hotel",
                address: "Waterfront Square 2",
                contact: "+46 8 123 456 78",
                owner: owner._id,
                city: "Stockholm",
                images: [
                    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200",
                    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1200",
                    "https://images.unsplash.com/photo-1517840901100-8179e982ad93?q=80&w=1200"
                ],
                description: "Minimalist Scandinavian design with harbor views and aurora-inspired lighting."
            }
        ];

        // Clear existing data
        await Hotel.deleteMany({});
        await Room.deleteMany({});

        const createdHotels = await Hotel.insertMany(hotelsData);
        console.log(`Seeded ${createdHotels.length} hotels`);

        // 3. Room Types and Configurations
        const roomTypes = [
            "Deluxe Suite", "Executive Suite", "Presidential Suite", "Standard Queen",
            "Standard King", "Twin Room", "Family Room", "Penthouse Suite",
            "Ocean View Suite", "Garden View Room", "City View Room", "Mountain View Suite"
        ];

        const amenitiesList = [
            ["Free WiFi", "Free Breakfast", "Room Service", "Air Conditioning"],
            ["Free WiFi", "Pool Access", "Gym Access", "Mini Bar"],
            ["Free WiFi", "Ocean View", "Balcony", "Room Service"],
            ["Free WiFi", "Mountain View", "Fireplace", "Spa Access"],
            ["Free WiFi", "City View", "Work Desk", "Coffee Maker"],
            ["Free WiFi", "Garden View", "Bathtub", "Room Service"],
            ["Free WiFi", "Free Breakfast", "Pool Access", "Balcony"],
            ["Free WiFi", "Jacuzzi", "King Bed", "Room Service"],
            ["Free WiFi", "Sea View", "Private Beach", "Butler Service"],
            ["Free WiFi", "Kitchenette", "Living Room", "Dining Area"]
        ];

        const roomImages = [
            [
                "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=800",
                "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800"
            ],
            [
                "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800",
                "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800"
            ],
            [
                "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800",
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800"
            ],
            [
                "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=800",
                "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?q=80&w=800"
            ],
            [
                "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=800",
                "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=800"
            ],
            [
                "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800",
                "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800"
            ],
            [
                "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800",
                "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800"
            ],
            [
                "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=800",
                "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=800"
            ],
            [
                "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=800",
                "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=800"
            ],
            [
                "https://images.unsplash.com/photo-1455587734955-081b22074882?q=80&w=800",
                "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=800"
            ]
        ];

        // 4. Generate 50+ Rooms
        const roomsData = [];
        let roomCount = 0;

        createdHotels.forEach((hotel, hotelIndex) => {
            // Each hotel gets 5-6 rooms
            const roomsPerHotel = 5 + (hotelIndex % 2);

            for (let i = 0; i < roomsPerHotel; i++) {
                const roomTypeIndex = (roomCount + i) % roomTypes.length;
                const amenitiesIndex = (roomCount + i) % amenitiesList.length;
                const imagesIndex = (roomCount + i) % roomImages.length;

                // Price variation based on room type and hotel
                let basePrice = 100 + (hotelIndex * 30);
                if (roomTypes[roomTypeIndex].includes("Suite")) basePrice += 100;
                if (roomTypes[roomTypeIndex].includes("Presidential") || roomTypes[roomTypeIndex].includes("Penthouse")) basePrice += 200;

                const priceVariation = Math.floor(Math.random() * 100);

                roomsData.push({
                    hotel: hotel._id,
                    roomType: roomTypes[roomTypeIndex],
                    pricePerNight: basePrice + priceVariation,
                    amenities: amenitiesList[amenitiesIndex],
                    images: roomImages[imagesIndex],
                    isAvailable: Math.random() > 0.2 // 80% available
                });
            }

            roomCount += roomsPerHotel;
        });

        const createdRooms = await Room.insertMany(roomsData);
        console.log(`Seeded ${createdRooms.length} rooms`);

        console.log("Seeding completed successfully!");
        console.log(`Total: ${createdHotels.length} hotels, ${createdRooms.length} rooms`);
        process.exit(0);
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedData();
