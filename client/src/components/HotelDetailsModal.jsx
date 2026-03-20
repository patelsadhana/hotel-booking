import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const HotelDetailsModal = ({ hotel, rooms, onClose }) => {
    const [selectedRoom, setSelectedRoom] = useState(null);
    const navigate = useNavigate();

    if (!hotel) return null;

    const handleBookRoom = (room) => {
        navigate(`/rooms/${room._id}`);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}>
            <div className="bg-white w-full max-w-6xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()}>

                {/* Header with Image */}
                <div className="relative h-72 bg-gradient-to-br from-slate-900 to-slate-700">
                    <img
                        src={hotel.images && hotel.images[0] ? hotel.images[0] : "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200"}
                        className="w-full h-full object-cover opacity-80"
                        alt={hotel.name}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200";
                        }}
                    />
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2.5 rounded-full shadow-lg transition-all"
                    >
                        <img src={assets.closeIcon} className="w-5 h-5" alt="close" />
                    </button>

                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <img src={assets.locationIcon} className="w-4 h-4 brightness-200" alt="" />
                                <span className="text-sm font-medium">{hotel.city}</span>
                            </div>
                            <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                                <img src={assets.starIconFilled} className="w-4 h-4" alt="" />
                                <span className="text-sm font-bold">
                                    {hotel.rating && hotel.rating > 0 ? hotel.rating : (4.1 + (hotel.name.length % 9) * 0.1).toFixed(1)}
                                </span>
                            </div>
                        </div>
                        <h2 className="text-4xl font-playfair font-bold mb-2">{hotel.name}</h2>
                        <p className="text-sm text-gray-200">{hotel.address}</p>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    {/* About Section */}
                    <div className="mb-8">
                        <h3 className="text-indigo-600 font-bold uppercase tracking-wider text-xs mb-3 flex items-center gap-2">
                            <span className="w-8 h-0.5 bg-indigo-600"></span>
                            About the Property
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            {hotel.description || "Experience luxury and comfort at this premium location with world-class amenities and exceptional service."}
                        </p>
                    </div>

                    {/* Rooms Section */}
                    <div>
                        <h3 className="text-gray-900 font-bold text-2xl mb-6 flex items-center justify-between">
                            <span>Available Rooms</span>
                            {rooms.length > 0 && (
                                <span className="text-sm font-normal text-gray-500">{rooms.length} {rooms.length === 1 ? 'room' : 'rooms'} available</span>
                            )}
                        </h3>

                        {rooms.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {rooms.map((room) => (
                                    <div
                                        key={room._id}
                                        className="border border-gray-200 rounded-2xl overflow-hidden hover:border-indigo-200 hover:shadow-lg transition-all duration-300 group bg-white"
                                    >
                                        {/* Room Image */}
                                        {room.images && room.images[0] && (
                                            <div className="relative h-48 overflow-hidden bg-gray-100">
                                                <img
                                                    src={room.images[0]}
                                                    alt={room.roomType}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                {room.isAvailable && (
                                                    <div className="absolute top-3 right-3 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                                                        Available
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        <div className="p-5">
                                            <div className="flex justify-between items-start mb-3">
                                                <div>
                                                    <h4 className="font-bold text-lg text-gray-900">{room.roomType}</h4>
                                                    <div className="flex items-center gap-1 mt-1">
                                                        <img src={assets.starIconFilled} className="w-3 h-3" alt="" />
                                                        <span className="text-xs text-gray-500">Highly Rated</span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-indigo-600 font-black text-2xl leading-none">${room.pricePerNight}</div>
                                                    <div className="text-[10px] text-gray-400 uppercase tracking-tight">per {hotel.priceType || 'night'}</div>
                                                </div>
                                            </div>

                                            {/* Amenities */}
                                            {room.amenities && room.amenities.length > 0 && (
                                                <div className="flex flex-wrap gap-1.5 mb-4">
                                                    {room.amenities.slice(0, 4).map((amenity, i) => (
                                                        <span key={i} className="text-[9px] bg-gray-50 border border-gray-200 px-2 py-1 rounded text-gray-600 font-medium uppercase tracking-wider">
                                                            {amenity}
                                                        </span>
                                                    ))}
                                                    {room.amenities.length > 4 && (
                                                        <span className="text-[9px] text-gray-400 px-2 py-1">+{room.amenities.length - 4} more</span>
                                                    )}
                                                </div>
                                            )}

                                            {/* Availability Status & Book Button */}
                                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                                <span className={`text-[11px] font-bold px-3 py-1.5 rounded-full ${room.isAvailable
                                                    ? 'bg-green-50 text-green-700 border border-green-200'
                                                    : 'bg-red-50 text-red-700 border border-red-200'
                                                    }`}>
                                                    {room.isAvailable ? '● Instantly Available' : '○ Fully Booked'}
                                                </span>
                                                <button
                                                    onClick={() => handleBookRoom(room)}
                                                    disabled={!room.isAvailable}
                                                    className={`text-xs font-bold px-6 py-3 rounded-xl transition-all duration-300 uppercase tracking-wide flex items-center gap-2 ${room.isAvailable
                                                        ? 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl hover:scale-105'
                                                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                        }`}
                                                >
                                                    {room.isAvailable && (
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                    )}
                                                    {room.isAvailable ? 'Book Now' : 'Unavailable'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <p className="text-gray-500 font-medium mb-1">No rooms listed yet</p>
                                <p className="text-gray-400 text-sm">Check back soon for available accommodations</p>
                            </div>
                        )}
                    </div>

                    {/* Contact Section */}
                    <div className="mt-8 pt-6 border-t border-gray-200">
                        <div className="flex items-center justify-between bg-gradient-to-r from-indigo-50 to-purple-50 p-5 rounded-2xl border border-indigo-100">
                            <div>
                                <p className="text-[10px] text-indigo-600 uppercase font-bold mb-1 tracking-wider">Need Help?</p>
                                <p className="text-sm font-bold text-gray-800">Contact Hotel Support</p>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-black text-indigo-600">{hotel.contact}</p>
                                <p className="text-[10px] text-gray-500 uppercase tracking-wide">Available 24/7</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HotelDetailsModal;

