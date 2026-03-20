import { useAuth, useUser } from "@clerk/clerk-react";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [showHotelReg, setShowHotelReg] = useState(false);

    const currency = import.meta.env.VITE_CURRENCY || "$";
    const navigate = useNavigate();
    const { user } = useUser();
    const { getToken } = useAuth();

    const [isOwner, setIsOwner] = useState(false);
    const [searchedCities, setSearchedCities] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [hotels, setHotels] = useState([]);

    const fetchRooms = async () => {
        try {
            const { data } = await axios.get("/api/rooms");
            if (data.success) {
                setRooms(data.rooms);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const fetchHotels = async () => {
        try {
            console.log('Fetching hotels from:', axios.defaults.baseURL + '/api/hotels');
            const { data } = await axios.get("/api/hotels");
            console.log('Hotels response:', data);
            if (data.success) {
                setHotels(data.hotels);
            } else {
                console.error('API returned success: false', data.message);
            }
        } catch (error) {
            console.error('Error fetching hotels:', error);
            console.error('Error details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status
            });
        }
    };

    useEffect(() => {
        fetchRooms();
        fetchHotels();
    }, []);

    const fetchUser = async () => {
        try {
            const token = await getToken();
            const { data } = await axios.get("/api/user", {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (data.success) {
                setIsOwner(data.role === "hotelOwner");
                setSearchedCities(data.recentSearchedCities);

                // If user data is generic placeholders, sync with Clerk
                if (data.username === 'User' || data.email === 'user@example.com' || !data.image || data.image.includes('placeholder.com')) {
                    const name = [user.firstName, user.lastName].filter(Boolean).join(' ') || user.username || 'Valued Guest';
                    const email = user.emailAddresses[0]?.emailAddress || '';
                    const image = user.imageUrl || '';

                    await axios.post("/api/user/sync-profile", {
                        username: name,
                        email: email,
                        image: image
                    }, {
                        headers: { Authorization: `Bearer ${token}` }
                    }).then(() => {
                        window.dispatchEvent(new CustomEvent('user-data-synced'));
                    });
                }
            } else {
                //Retry Fetching User Details after 5 second
                setTimeout(() => {
                    fetchUser();
                }, 5000);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };
    useEffect(() => {
        if (user) {
            fetchUser();
        }
    }, [user]);

    const value = {
        currency,
        navigate,
        user,
        getToken,
        isOwner,
        setIsOwner,
        axios,
        showHotelReg,
        setShowHotelReg,
        searchedCities,
        setSearchedCities,
        rooms,
        fetchRooms,
        hotels,
        fetchHotels,
    };
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        console.error("useAppContext must be used within an AppProvider");
    }
    return context;
};
