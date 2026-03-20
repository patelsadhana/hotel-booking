import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const cities = ["New York", "London", "Paris", "Dubai", "Singapore"]; // example list

const Hero = () => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];

  // state for form values
  const [form, setForm] = useState({
    destination: "",
    checkIn: today,
    checkOut: "",
    guests: 1,
  });

  // handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  // handle search submit
  const handleSearch = (e) => {
    e.preventDefault();

    // Navigate to hotels with search params
    navigate(
      `/hotels?destination=${form.destination}&checkIn=${form.checkIn}&checkOut=${form.checkOut}&guests=${form.guests}`
    );
  };

  return (
    <div
      className='flex flex-col items-start justify-center px-6 md:px-16 lg:24 
    xl:px-32 text-white bg-slate-900 bg-[linear-gradient(rgba(0,0,0,0.3),rgba(0,0,0,0.3)),url("https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1920&auto=format&fit=crop")] bg-no-repeat bg-cover 
    bg-center h-screen shadow-inner'
    >
      <div className="animate-fade-in-up">
        <p className="bg-indigo-500/80 backdrop-blur-sm px-4 py-1.5 rounded-full inline-block text-sm font-semibold tracking-wide flex items-center gap-2">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
          The Ultimate Hotel Experience
        </p>
        <h1
          className="font-playfair text-2xl md:text-5xl md:text-[56px] md:leading-[56px] 
        font-bold md:font-extrabold max-w-xl mt-4"
        >
          Discover Your Perfect Gateway Destination
        </h1>
        <p className="max-w-130 mt-2 text-sm md:text-base">
          Unparalleled Luxury and comfort await at the world's most exclusive
          hotels and resorts. Start your journey today.
        </p>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="bg-white text-gray-500 rounded-lg px-6 py-4 mt-8  
        flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto"
        >
          {/* Destination */}
          <div>
            <div className="flex items-center gap-2">
              <img src={assets.calenderIcon} alt="" className="h-4" />
              <label htmlFor="destination">Destination</label>
            </div>
            <input
              list="destinations"
              id="destination"
              value={form.destination}
              onChange={handleChange}
              type="text"
              className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
              placeholder="Type here"
              required
            />
            <datalist id="destinations">
              {cities.map((city, index) => (
                <option value={city} key={index} />
              ))}
            </datalist>
          </div>

          {/* Check in */}
          <div>
            <div className="flex items-center gap-2">
              <img src={assets.calenderIcon} alt="" className="h-4" />
              <label htmlFor="checkIn">Check in</label>
            </div>
            <input
              id="checkIn"
              value={form.checkIn}
              onChange={handleChange}
              type="date"
              className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            />
          </div>

          {/* Check out */}
          <div>
            <div className="flex items-center gap-2">
              <img src={assets.calenderIcon} alt="" className="h-4" />
              <label htmlFor="checkOut">Check out</label>
            </div>
            <input
              id="checkOut"
              value={form.checkOut}
              onChange={handleChange}
              type="date"
              className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            />
          </div>

          {/* Guests */}
          <div className="flex md:flex-col max-md:gap-2 max-md:items-center">
            <label htmlFor="guests">Guests</label>
            <input
              id="guests"
              type="number"
              min={1}
              max={4}
              value={form.guests}
              onChange={handleChange}
              className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none max-w-16"
              placeholder="0"
            />
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-1 rounded-md bg-indigo-600 
          py-3 px-6 text-white my-auto cursor-pointer hover:bg-indigo-700 transition-colors shadow-lg active:scale-95"
          >
            <img src={assets.searchIcon} alt="searchIcon" className="h-6 invert" />
            <span className="font-semibold">Search</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Hero;
