import { useClerk } from "@clerk/clerk-react";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { assets, facilityIcons, roomCommonData } from "../assets/assets";
import StartRating from "../components/StartRating";
import { useAppContext } from "../context/AppContext";

const RoomDetails = () => {
  const { id } = useParams();
  const { user, getToken, navigate } = useAppContext();
  const { openSignIn } = useClerk();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null);

  const [bookingData, setBookingData] = useState({
    checkInDate: "",
    checkOutDate: "",
    guests: 1
  });

  const onBookingHandler = async (e) => {
    e.preventDefault();
    try {
      console.log('=== Booking Handler Started ===');
      console.log('Getting authentication token...');

      const token = await getToken();
      console.log('Token retrieved:', token ? 'Token exists (length: ' + token.length + ')' : 'No token');

      if (!token) {
        console.log('User not authenticated - redirecting to login');
        toast.error("Please login to book a room", {
          duration: 4000,
        });
        // Store the intended booking in sessionStorage
        sessionStorage.setItem('pendingBooking', JSON.stringify({
          roomId: id,
          ...bookingData
        }));
        // Open sign-in modal
        openSignIn();
        return;
      }

      console.log('Sending booking request with data:', {
        room: id,
        ...bookingData
      });

      const { data } = await axios.post("/api/booking/book", {
        room: id,
        ...bookingData
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log('Booking response:', data);

      if (data.success) {
        toast.success(data.message);
        navigate("/my-bookings");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Booking error:", error);
      console.error("Error response:", error.response?.data);
      toast.error(error.response?.data?.message || error.message || "Booking failed. Please try again.");
    }
  };

  const fetchRoom = async () => {
    try {
      const { data } = await axios.get(`/api/rooms/${id}`);
      if (data.success) {
        setRoom(data.room);
        setMainImage(data.room.images[0]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (id === 'owner') {
      navigate('/');
      return;
    }
    fetchRoom();
  }, [id]);

  return (
    room && (
      <div className="py-28 px-4 md:px-16 lg:px-24 xl:px-32">
        {/* Login Prompt Banner */}
        {!user && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-600 p-4 mb-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <div>
                  <p className="font-bold text-gray-900">Login Required to Book</p>
                  <p className="text-sm text-gray-600">Sign in to reserve this room and manage your bookings</p>
                </div>
              </div>
              <button
                onClick={() => openSignIn()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg"
              >
                Login Now
              </button>
            </div>
          </div>
        )}

        {/* Room Details */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
          <h1 className="text-3xl md:text-4xl font-playfair">
            {room.hotel.name}{" "}
            <span className="font-inter text-sm">({room.roomType})</span>
          </h1>
          <p className="text-xs font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full">
            20% OFF
          </p>
        </div>

        {/* Room Rating */}
        <div className="flex items-center gap-1 mt-2">
          <StartRating />
          <p className="ml-2">200+ reviews</p>
        </div>

        {/* Room Address */}
        <div className="flex items-center gap-1 text-gray-500 mt-2">
          <img src={assets.locationIcon} alt="location-icon" />
          <span>{room.hotel.address}</span>
        </div>

        {/* Room Images */}
        <div className="flex flex-col lg:flex-row mt-6 gap-6">
          <div className="lg:w-1/2 w-full">
            <img
              src={mainImage}
              alt="Room"
              className="w-full rounded-xl shadow-lg object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 lg:w-1/2 w-full">
            {room?.images?.length > 1 &&
              room.images.map((image, index) => (
                <img
                  onClick={() => setMainImage(image)}
                  key={index}
                  src={image}
                  alt="Room Thumbnail"
                  className={`w-full rounded-xl shadow-md object-cover cursor-pointer 
                    ${mainImage === image
                      ? "outline outline-2 outline-orange-500"
                      : ""
                    }`}
                />
              ))}
          </div>
        </div>

        {/* Room Highlights */}
        <div className="flex flex-col md:flex-row md:justify-between mt-10">
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-playfair">
              Experience Luxury like Never Before
            </h1>
            <div className="flex flex-wrap gap-2 mt-4">
              {room?.amenities?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100"
                >
                  <img
                    src={facilityIcons[item]}
                    alt={item}
                    className="w-5 h-5"
                  />
                  <p className="text-xs">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Room Price */}
          <p className="text-2xl font-medium mt-6 md:mt-0">
            ${room.pricePerNight} <span className="text-sm text-gray-400 capitalize">/ {room.hotel.priceType === 'day/night' ? 'day & night' : room.hotel.priceType || 'night'}</span>
          </p>
        </div>

        {/* Check-In / Check-Out Form */}
        <form
          onSubmit={onBookingHandler}
          className="flex flex-col md:flex-row items-start md:items-center
          justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] 
          p-6 rounded-xl mx-auto mt-16 max-w-6xl"
        >
          <div
            className="flex flex-col flex-wrap md:flex-row items-start 
            md:items-center gap-4 md:gap-10 text-gray-500"
          >
            {/* Check-In */}
            <div className="flex flex-col">
              <label htmlFor="checkInDate" className="font-medium">
                Check-In
              </label>
              <input
                type="date"
                id="checkInDate"
                value={bookingData.checkInDate}
                onChange={(e) => setBookingData({ ...bookingData, checkInDate: e.target.value })}
                className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>

            <div className="w-px h-[60px] bg-gray-300/70 max-md:hidden"></div>

            {/* Check-Out */}
            <div className="flex flex-col">
              <label htmlFor="checkOutDate" className="font-medium">
                Check-Out
              </label>
              <input
                type="date"
                id="checkOutDate"
                value={bookingData.checkOutDate}
                onChange={(e) => setBookingData({ ...bookingData, checkOutDate: e.target.value })}
                className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>

            <div className="w-px h-[60px] bg-gray-300/70 max-md:hidden"></div>

            {/* Guests */}
            <div className="flex flex-col">
              <label htmlFor="guests" className="font-medium">
                Guests
              </label>
              <input
                type="number"
                id="guests"
                value={bookingData.guests}
                onChange={(e) => setBookingData({ ...bookingData, guests: e.target.value })}
                placeholder="0"
                className="w-20 rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>

            <div className="w-px h-[60px] bg-gray-300/70 max-md:hidden"></div>

            {/* Total Price Preview */}
            <div className="flex flex-col">
              <p className="font-medium text-gray-400 text-sm">Estimated Total</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">
                {bookingData.checkInDate && bookingData.checkOutDate ? (() => {
                  const checkIn = new Date(bookingData.checkInDate);
                  const checkOut = new Date(bookingData.checkOutDate);
                  const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
                  if (nights <= 0) return '---';

                  const stayType = room.hotel.priceType || 'night';
                  const duration = stayType === 'day' ? nights + 1 : nights;
                  return `$${room.pricePerNight * duration}`;
                })() : `$${room.pricePerNight}`}
              </p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                {bookingData.checkInDate && bookingData.checkOutDate ? (() => {
                  const checkIn = new Date(bookingData.checkInDate);
                  const checkOut = new Date(bookingData.checkOutDate);
                  const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
                  if (nights <= 0) return 'Invalid dates';

                  const stayType = room.hotel.priceType || 'night';
                  const duration = stayType === 'day' ? nights + 1 : nights;
                  const label = stayType === 'day/night' ? 'day & night' : stayType;
                  return `${duration} ${label}(s) stay`;
                })() : `Per ${room.hotel.priceType || 'night'}`}
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all 
             text-white rounded-md max-md:w-full max-md:mt-6 
             md:px-6 py-3 md:py-4 text-base cursor-pointer font-semibold
             shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Book Now
          </button>

          {/* Login Helper Text */}
          <p className="text-xs text-gray-500 mt-2 md:mt-0 md:ml-4 max-md:text-center">
            {user ? "✓ Ready to book" : "⚠️ Login required to book"}
          </p>
        </form>
        {/* common specification */}
        <div className="mt-25 space-y-4">
          {roomCommonData.map((spec, index) => (
            <div key={index} className="flex items-start gap-2">
              <img
                src={spec.icon}
                alt={`${spec.title}--icon`}
                className="w-6.5"
              />
              <div>
                <p className="text-base">{spec.title}</p>
                <p className="text-gray-500">{spec.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-3xl border-y border-gray-300 my-15 py-10 text-gray-500">
          <p>
            Guests will be allocated on the ground floor according to
            Availabilit. ypu get a comfortable Two bedroom apartment has a true
            city felling.The price quoted is for two guests at the guests slot
            please mark the number of ground floor according to Availabilit. You
            get the comfortable two bedroom apartment that has a true ity
            feeling.
          </p>
        </div>

        {/* Hosted by */}
        <div className="flex flex-col items-start gap-4">
          <div className="flex gap-4">

         
            <div>
              <p className="text-lg md:text-xl">Hosted by {room.hotel.name}</p>
              <div className="flex items-center mt-1">
                <StartRating />
                <p className="ml-2">200+ reviews</p>
              </div>
            </div>
          </div>
          <button
            className="px-6 py-2.5 mt-4 rounded text-white bg-blue-600 
hover:bg-blue-700 transition-all cursor-pointer"
          >
            Contact Now
          </button>
        </div>
      </div>
    )
  );
}

export default RoomDetails
