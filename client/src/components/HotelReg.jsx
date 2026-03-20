import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext.jsx";

const HotelReg = () => {
  const { setShowHotelReg, getToken } = useAppContext();
  const navigate = useNavigate();

  // form state
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    address: "",
    city: "",
  });

  // state to track registration success
  const [isRegistered, setIsRegistered] = useState(false);

  // handle change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = await getToken();
      await axios.post("/api/hotels", formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success("Hotel registered successfully!");
      setIsRegistered(true); // mark as registered
      // Do NOT close popup or navigate immediately
    } catch (error) {
      console.error(error);
      toast.error("Failed to register hotel");
    }
  };

  // handle dashboard navigation
  const goToDashboard = () => {
    setShowHotelReg(false); // close popup first
    navigate("/owner"); // then navigate to dashboard
  };

  return (
    <div className="fixed top-0 bottom-0 left-0 right-0 z-[100] flex items-center justify-center bg-black/70">
      <form
        className="flex bg-white rounded-xl max-w-4xl max-md:mx-2"
        onSubmit={handleSubmit}
      >
        <img
          src={assets.regImage}
          alt="reg-image"
          className="w-1/2 rounded-xl hidden md:block"
        />

        <div className="relative flex flex-col items-center md:w-1/2 p-8 md:p-10">
          <img
            src={assets.closeIcon}
            alt="close-icon"
            className="absolute top-4 right-4 h-4 w-4 cursor-pointer"
            onClick={() => setShowHotelReg(false)}
          />
          <p className="text-2xl font-semibold mt-6">Register Your Hotel</p>

          {!isRegistered ? (
            <>
              {/* Hotel Name */}
              <div className="w-full mt-4">
                <label htmlFor="name" className="font-medium text-gray-500">
                  Hotel Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Type here"
                  className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
                  required
                />
              </div>

              {/* Phone */}
              <div className="w-full mt-4">
                <label htmlFor="contact" className="font-medium text-gray-500">
                  Phone
                </label>
                <input
                  id="contact"
                  type="text"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Type here"
                  className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
                  required
                />
              </div>

              {/* Address */}
              <div className="w-full mt-4">
                <label htmlFor="address" className="font-medium text-gray-500">
                  Address
                </label>
                <input
                  id="address"
                  type="text"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Type here"
                  className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
                  required
                />
              </div>

              {/* Select City Drop Down */}
              <div className="w-full mt-4 max-w-60 mr-auto">
                <label htmlFor="city" className="font-medium text-gray-500">
                  City
                </label>
                <select
                  id="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
                  required
                >
                  <option value="">Select City</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pricing Model */}
              <div className="w-full mt-4 max-w-60 mr-auto">
                <label htmlFor="priceType" className="font-medium text-gray-500">
                  Pricing Model
                </label>
                <select
                  id="priceType"
                  value={formData.priceType || 'night'}
                  onChange={handleChange}
                  className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
                  required
                >
                  <option value="night">Per Night</option>
                  <option value="day">Per Day</option>
                  <option value="day/night">Day & Night</option>
                </select>
                <p className="text-[10px] text-gray-400 mt-1 italic">
                  * How you charge your guests.
                </p>
              </div>

              <button
                type="submit"
                className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white mr-auto px-6 py-2 rounded cursor-pointer mt-6"
              >
                Register
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center mt-6">
              <p className="text-green-600 font-semibold mb-4">
                Hotel registered successfully!
              </p>
              <button
                onClick={goToDashboard}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
              >
                Go to Dashboard
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default HotelReg;
