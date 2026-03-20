
import { SignIn, SignUp } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import HotelReg from "./components/HotelReg";
import Loading from "./components/Loading";
import Navbar from "./components/Navbar";
import { useAppContext } from "./context/AppContext";
import About from "./pages/About";
import AllHotels from "./pages/AllHotels";
import AllRooms from "./pages/AllRooms";
import Home from "./pages/Home";
import AddRoom from "./pages/hotelOwner/AddRoom";
import Dashboard from "./pages/hotelOwner/Dashboard";
import Layout from "./pages/hotelOwner/Layout";
import ListRoom from "./pages/hotelOwner/ListRoom";
import MyBookings from "./pages/MyBookings";
import RoomDetails from "./pages/RoomDetails";

//import { useAppContext } from "./conext/AppContext";

const App = () => {
  const location = useLocation();
  const isOwnerPath = location.pathname.includes("owner");
  const { showHotelReg } = useAppContext();
  const [isPageLoading, setIsPageLoading] = useState(false);

  // Trigger loading animation on every route change
  useEffect(() => {
    setIsPageLoading(true);
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 600); // Brief loader for smooth feel
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div>
      {isPageLoading && <Loading fullScreen text="Discovering..." />}
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 4000,
          style: {
            background: '#fff',
            color: '#363636',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            borderRadius: '12px',
            padding: '16px',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      {!isOwnerPath && <Navbar />}
      {showHotelReg && <HotelReg />}
      <div className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hotels" element={<AllHotels />} />
          <Route path="/rooms" element={<AllRooms />} />
          <Route path="/rooms/:id" element={<RoomDetails />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/about" element={<About />} />

          {/* Authentication Routes */}
          <Route path="/sign-in" element={
            <div className="flex items-center justify-center py-20 px-4">
              <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
            </div>
          } />
          <Route path="/sign-up" element={
            <div className="flex items-center justify-center py-20 px-4">
              <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
            </div>
          } />

          {/* Owner routes */}
          <Route path="/owner" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="add-room" element={<AddRoom />} />
            <Route path="list-room" element={<ListRoom />} />
          </Route>
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;
