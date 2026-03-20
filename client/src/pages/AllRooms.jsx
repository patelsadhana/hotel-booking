import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import StartRating from "../components/StartRating";

const CheckBox = ({ label, selected = false, onChange = () => { } }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm hover:text-indigo-600 transition-colors">
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => onChange(e.target.checked, label)}
        className="w-4 h-4 accent-indigo-600 cursor-pointer"
      />
      <span className="font-medium">{label}</span>
    </label>
  );
};

const RadioButton = ({ label, selected = false, onChange = () => { } }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm hover:text-indigo-600 transition-colors">
      <input
        type="radio"
        name="sortOption"
        checked={selected}
        onChange={(e) => onChange(e.target.checked, label)}
        className="w-4 h-4 accent-indigo-600 cursor-pointer"
      />
      <span className="font-medium">{label}</span>
    </label>
  );
};

const AllRooms = () => {
  const navigate = useNavigate();
  const [openFilters, setOpenFilters] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);

  // Filter states
  const [selectedRoomTypes, setSelectedRoomTypes] = useState([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [selectedSort, setSelectedSort] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const fetchRooms = async () => {
    try {
      const { data } = await axios.get("/api/rooms");
      if (data.success) {
        setRooms(data.rooms);
        setFilteredRooms(data.rooms);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // Filter options
  const roomTypes = [
    "Deluxe Suite", "Executive Suite", "Presidential Suite",
    "Standard Queen", "Standard King", "Twin Room",
    "Family Room", "Penthouse Suite", "Ocean View Suite",
    "Garden View Room", "City View Room", "Mountain View Suite"
  ];

  const priceRanges = [
    { label: "$0 - $150", min: 0, max: 150 },
    { label: "$150 - $250", min: 150, max: 250 },
    { label: "$250 - $400", min: 250, max: 400 },
    { label: "$400 - $600", min: 400, max: 600 },
    { label: "$600+", min: 600, max: Infinity }
  ];

  const amenitiesList = [
    "Free WiFi", "Free Breakfast", "Pool Access", "Gym Access",
    "Room Service", "Air Conditioning", "Ocean View", "Balcony",
    "Mountain View", "City View", "Spa Access", "Mini Bar",
    "Jacuzzi", "Kitchenette", "Private Beach"
  ];

  const sortOptions = [
    "Price: Low to High",
    "Price: High to Low",
    "Name: A to Z",
    "Name: Z to A"
  ];

  // Apply filters
  useEffect(() => {
    let result = [...rooms];

    // Search filter
    if (searchQuery) {
      result = result.filter(room =>
        room.roomType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        room.hotel?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        room.hotel?.city?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Room type filter
    if (selectedRoomTypes.length > 0) {
      result = result.filter(room => selectedRoomTypes.includes(room.roomType));
    }

    // Price range filter
    if (selectedPriceRanges.length > 0) {
      result = result.filter(room => {
        return selectedPriceRanges.some(range => {
          const priceRange = priceRanges.find(pr => pr.label === range);
          return room.pricePerNight >= priceRange.min && room.pricePerNight < priceRange.max;
        });
      });
    }

    // Amenities filter
    if (selectedAmenities.length > 0) {
      result = result.filter(room =>
        selectedAmenities.every(amenity => room.amenities?.includes(amenity))
      );
    }

    // Availability filter
    if (availableOnly) {
      result = result.filter(room => room.isAvailable);
    }

    // Sorting
    if (selectedSort === "Price: Low to High") {
      result.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (selectedSort === "Price: High to Low") {
      result.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (selectedSort === "Name: A to Z") {
      result.sort((a, b) => a.roomType.localeCompare(b.roomType));
    } else if (selectedSort === "Name: Z to A") {
      result.sort((a, b) => b.roomType.localeCompare(a.roomType));
    }

    setFilteredRooms(result);
  }, [rooms, selectedRoomTypes, selectedPriceRanges, selectedAmenities, selectedSort, searchQuery, availableOnly]);

  const handleRoomTypeChange = (checked, label) => {
    if (checked) {
      setSelectedRoomTypes(prev => [...prev, label]);
    } else {
      setSelectedRoomTypes(prev => prev.filter(item => item !== label));
    }
  };

  const handlePriceRangeChange = (checked, label) => {
    if (checked) {
      setSelectedPriceRanges(prev => [...prev, label]);
    } else {
      setSelectedPriceRanges(prev => prev.filter(item => item !== label));
    }
  };

  const handleAmenityChange = (checked, label) => {
    if (checked) {
      setSelectedAmenities(prev => [...prev, label]);
    } else {
      setSelectedAmenities(prev => prev.filter(item => item !== label));
    }
  };

  const handleSortChange = (checked, label) => {
    if (checked) setSelectedSort(label);
  };

  const clearAllFilters = () => {
    setSelectedRoomTypes([]);
    setSelectedPriceRanges([]);
    setSelectedAmenities([]);
    setSelectedSort("");
    setSearchQuery("");
    setAvailableOnly(false);
  };

  const activeFiltersCount = selectedRoomTypes.length + selectedPriceRanges.length + selectedAmenities.length + (availableOnly ? 1 : 0);

  return (
    <div className="flex flex-col-reverse lg:flex-row items-start justify-between gap-8 pt-28 md:pt-36 px-4 md:px-16 lg:px-24 xl:px-32 pb-20 bg-slate-50 min-h-screen">

      {/* Filters Sidebar */}
      <div className={`lg:sticky lg:top-28 w-full lg:w-80 bg-white rounded-2xl shadow-lg p-6 ${openFilters ? 'block' : 'hidden lg:block'}`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Filters</h2>
          {activeFiltersCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-bold uppercase tracking-wide"
            >
              Clear All ({activeFiltersCount})
            </button>
          )}
        </div>

        {/* Search */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-gray-700 mb-2">Search</label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rooms, hotels, cities..."
            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
          />
        </div>

        {/* Availability */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
            <span className="text-sm font-bold text-gray-700">Available Rooms Only</span>
          </label>
        </div>

        {/* Room Types */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="text-sm font-bold text-gray-700 mb-3">Room Type</h3>
          <div className="max-h-48 overflow-y-auto pr-2 space-y-1">
            {roomTypes.map((type) => (
              <CheckBox
                key={type}
                label={type}
                selected={selectedRoomTypes.includes(type)}
                onChange={handleRoomTypeChange}
              />
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="text-sm font-bold text-gray-700 mb-3">Price Range</h3>
          {priceRanges.map((range) => (
            <CheckBox
              key={range.label}
              label={range.label}
              selected={selectedPriceRanges.includes(range.label)}
              onChange={handlePriceRangeChange}
            />
          ))}
        </div>

        {/* Amenities */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="text-sm font-bold text-gray-700 mb-3">Amenities</h3>
          <div className="max-h-48 overflow-y-auto pr-2 space-y-1">
            {amenitiesList.map((amenity) => (
              <CheckBox
                key={amenity}
                label={amenity}
                selected={selectedAmenities.includes(amenity)}
                onChange={handleAmenityChange}
              />
            ))}
          </div>
        </div>

        {/* Sort */}
        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-3">Sort By</h3>
          {sortOptions.map((option) => (
            <RadioButton
              key={option}
              label={option}
              selected={selectedSort === option}
              onChange={handleSortChange}
            />
          ))}
        </div>
      </div>

      {/* Room List */}
      <div className="flex-1 w-full">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900">Hotel Rooms</h1>
            <p className="text-sm md:text-base text-gray-500 mt-2 max-w-2xl">
              Showing {filteredRooms.length} of {rooms.length} available rooms
            </p>
          </div>
          <button
            onClick={() => setOpenFilters(!openFilters)}
            className="lg:hidden mt-4 md:mt-0 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-700 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </button>
        </div>

        {filteredRooms.length > 0 ? (
          <div className="space-y-6">
            {filteredRooms.map((room) => (
              <div
                key={room._id}
                className="flex flex-col md:flex-row items-start gap-6 bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative md:w-2/5 h-64 md:h-auto overflow-hidden">
                  <img
                    onClick={() => {
                      navigate(`/rooms/${room._id}`);
                      scrollTo(0, 0);
                    }}
                    src={room.images && room.images[0] ? room.images[0] : "https://images.unsplash.com/photo-1611892440504-42a792e24d32"}
                    alt={room.roomType}
                    title="View Room Details"
                    className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
                  />
                  {room.isAvailable && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                      Available
                    </div>
                  )}
                </div>

                <div className="md:w-3/5 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-indigo-600 text-xs font-bold uppercase tracking-wider">{room.hotel?.city}</p>
                        <h3
                          onClick={() => {
                            navigate(`/rooms/${room._id}`);
                            scrollTo(0, 0);
                          }}
                          className="text-gray-900 text-2xl font-playfair font-bold cursor-pointer hover:text-indigo-600 transition-colors mt-1"
                        >
                          {room.roomType}
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">{room.hotel?.name}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-indigo-600 text-3xl font-black">${room.pricePerNight}</div>
                        <div className="text-xs text-gray-400 capitalize tracking-tight">per {room.hotel?.priceType === 'day/night' ? 'day & night' : room.hotel?.priceType || 'night'}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <StartRating />
                      <p className="text-sm text-gray-500">200+ reviews</p>
                    </div>

                    <div className="flex items-center gap-2 text-gray-500 mt-3 text-sm">
                      <img src={assets.locationIcon} alt="location" className="w-4 h-4" />
                      <span>{room.hotel?.address}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {room.amenities?.slice(0, 5).map((amenity, i) => (
                        <span key={i} className="text-[10px] bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-medium uppercase tracking-wide border border-indigo-100">
                          {amenity}
                        </span>
                      ))}
                      {room.amenities?.length > 5 && (
                        <span className="text-[10px] text-gray-400 px-3 py-1">+{room.amenities.length - 5} more</span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      navigate(`/rooms/${room._id}`);
                      scrollTo(0, 0);
                    }}
                    className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg uppercase tracking-wide"
                  >
                    View Details & Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-600 font-medium text-lg">No rooms match your filters</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria</p>
            <button
              onClick={clearAllFilters}
              className="mt-6 text-indigo-600 hover:text-indigo-800 font-bold text-sm"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllRooms;
