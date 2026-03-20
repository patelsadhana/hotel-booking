import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';


const HotelCard = ({ room, index }) => {
  return (
    <Link
      to={"/rooms/" + room._id}
      onClick={() => scrollTo(0, 0)}
      key={room._id}
      className="relative max-w-70 w-full
    rounded-xl overflow-hidden bg-white text-gray-500/90 shadow-
    [0px_4px_4px_rgba(0,0,0,0.05)]">
      <img
        src={room.images[0]}
        alt={room.roomType}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200";
        }}
      />

      {index % 2 === 0 &&
        <p
          className="px-3 py-1 absolute top-3 left-3 text-xs bg-white 
    text-gray-800 font-medium rounded-full"
        >Best Seller</p>
      }

      <div className="p-4 pt-5">
        <div className="flex items-center justify-between">
          <p className="font-playfair text-xl font-medium text-gray-800">
            {room.hotel.name}
          </p>
          <div className="flex items-center gap-1">
            <img src={assets.starIconFilled} alt="start-icon" />
            {room.hotel.rating && room.hotel.rating > 0 ? room.hotel.rating : (4.1 + (index % 9) * 0.1).toFixed(1)}
          </div>
        </div>
        <div className="flex items-center gap-1 text-sm ">
          <img src={assets.locationIcon} alt="location-icon" />
          <span>{room.hotel.address}</span>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl text-gray-800">
            ${room.pricePerNight}
          </span>
          <span className="text-[10px] text-gray-400"> / {room.hotel.priceType || 'full day & night'}</span>

          <button
            className="px-4 py-2 text-sm font-medium border
          border-gray-300 rounded hover:bg-gray-50 transition-all
          cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    </Link>
  );
}

export default HotelCard
