import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { assets, hotelsDummyData } from "../assets/assets";
import HotelDetailsModal from "../components/HotelDetailsModal";
import HotelListingCard from "../components/HotelListingCard";
import Title from "../components/Title";
import { useAppContext } from "../context/AppContext";

const AllHotels = () => {
    const { hotels, rooms } = useAppContext();
    const [searchParams] = useSearchParams();
    const destinationQuery = searchParams.get('destination')?.toLowerCase() || "";

    const [selectedHotel, setSelectedHotel] = useState(null);

    const baseHotels = hotels && hotels.length > 0 ? hotels : hotelsDummyData;

    const displayHotels = destinationQuery
        ? baseHotels.filter(hotel =>
            hotel.city?.toLowerCase().includes(destinationQuery) ||
            hotel.name?.toLowerCase().includes(destinationQuery)
        )
        : baseHotels;

    // Filter rooms for the selected hotel from the global rooms state
    const hotelRooms = selectedHotel
        ? rooms.filter(room => {
            const hotelId = typeof room.hotel === 'string' ? room.hotel : room.hotel?._id;
            return hotelId === selectedHotel._id;
        })
        : [];

    return (
        <div className="pt-28 md:pt-36 px-6 md:px-16 lg:px-24 xl:px-32 pb-20 bg-slate-50 min-h-screen">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                <Title align="left" title="Our Premium Hotels" subTitle="Explore our handpicked collection of world-class hotels and resorts." />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayHotels.map((hotel, index) => (
                    <HotelListingCard
                        key={hotel._id}
                        hotel={hotel}
                        index={index}
                        onClick={setSelectedHotel}
                    />
                ))}
            </div>

            {displayHotels.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-sm w-full">
                    <img src={assets.uploadArea} className="w-20 opacity-20 mb-4" alt="" />
                    <p className="text-gray-400">No hotels found. Stay tuned for new properties!</p>
                </div>
            )}

            {/* Hotel Details Popup */}
            {selectedHotel && (
                <HotelDetailsModal
                    hotel={selectedHotel}
                    rooms={hotelRooms}
                    onClose={() => setSelectedHotel(null)}
                />
            )}
        </div>
    );
};

export default AllHotels;
