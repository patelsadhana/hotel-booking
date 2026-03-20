import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { assets } from "../assets/assets";
import Loading from "../components/Loading";
import PaymentModal from "../components/PaymentModal";
import Title from "../components/Title";
import { useAppContext } from "../context/AppContext";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const { getToken, user, navigate, axios } = useAppContext();

  const fetchBookings = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get("/api/booking/user", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (data.success) {
        setBookings(data.bookings);
      }
    } catch (error) {
      toast.error(error.message, {
        position: 'top-right',
      });
    }
  };

  const handlePayNow = (booking) => {
    setSelectedBooking(booking);
    setShowPaymentModal(true);
  };

  const handleOpenDetails = (booking) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
  };

  const handlePaymentSuccess = async (bookingId) => {
    // Update the booking status in the local state
    setBookings(bookings.map(b =>
      b._id === bookingId ? { ...b, isPaid: true } : b
    ));

    // Optionally, update on the server
    try {
      const token = await getToken();
      await axios.patch(`/api/booking/${bookingId}/pay`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (error) {
      console.error('Error updating payment status:', error);
      toast.error('Failed to update payment status', {
        position: 'top-right',
      });
    }
  };

  const handleCancelBooking = async (bookingId) => {
    toast((t) => (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="text-3xl">⚠️</div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Cancel Booking?</h3>
            <p className="text-sm text-gray-600">
              Are you sure you want to cancel this booking? This action cannot be undone.
            </p>
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold"
          >
            No, Keep It
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              setIsLoading(true);
              try {
                const token = await getToken();
                const { data } = await axios.patch(
                  `/api/booking/${bookingId}/cancel`,
                  {},
                  {
                    headers: { Authorization: `Bearer ${token}` }
                  }
                );

                if (data.success) {
                  toast.success(data.message, {
                    icon: '✅',
                    position: 'top-right',
                    duration: 6000,
                  });
                  // Update local state
                  setBookings(bookings.map(b =>
                    b._id === bookingId ? { ...b, ...data.booking } : b
                  ));

                  // Update selectedBooking to show refund status in modal
                  if (selectedBooking && selectedBooking._id === bookingId) {
                    setSelectedBooking({ ...selectedBooking, ...data.booking });
                  }
                } else {
                  toast.error(data.message || 'Failed to cancel booking', {
                    icon: '❌',
                    position: 'top-right',
                  });
                }
              } catch (error) {
                console.error('Error cancelling booking:', error);
                toast.error('Failed to cancel booking', {
                  icon: '❌',
                  position: 'top-right',
                });
              } finally {
                setIsLoading(false);
              }
            }}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 font-semibold"
          >
            Yes, Cancel Booking
          </button>
        </div>
      </div>
    ), {
      duration: Infinity,
      position: 'top-center',
      style: {
        maxWidth: '500px',
        padding: '16px',
        borderRadius: '12px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
    });
  };

  const handleRemoveBooking = async (bookingId) => {
    // Show custom confirmation toast
    toast((t) => (
      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <span className="text-xl">🗑️</span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 mb-1">Remove Booking?</h3>
            <p className="text-sm text-gray-600">
              Are you sure you want to permanently remove this booking from your history? This action cannot be undone.
            </p>
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <button
            onClick={() => {
              toast.dismiss(t.id);
            }}
            className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            No, Keep It
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);

              try {
                const token = await getToken();
                const { data } = await axios.delete(`/api/booking/${bookingId}`, {
                  headers: { Authorization: `Bearer ${token}` }
                });

                if (data.success) {
                  toast.success('Booking removed successfully', {
                    icon: '✅',
                    position: 'top-right',
                  });
                  // Remove from local state
                  setBookings(bookings.filter(b => b._id !== bookingId));
                } else {
                  toast.error(data.message || 'Failed to remove booking', {
                    position: 'top-right',
                  });
                }
              } catch (error) {
                console.error('Error removing booking:', error);
                toast.error(error.response?.data?.message || 'Failed to remove booking', {
                  position: 'top-right',
                });
              }
            }}
            className="px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
          >
            Yes, Remove It
          </button>
        </div>
      </div>
    ), {
      duration: Infinity,
      position: 'top-center',
      style: {
        maxWidth: '500px',
        padding: '16px',
      },
    });
  };

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  // Filter bookings by status
  const getFilteredBookings = () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0); // Reset to start of day for accurate comparison

    switch (activeTab) {
      case 'upcoming':
        return bookings.filter(b => {
          const checkIn = new Date(b.checkInDate);
          return checkIn > now && b.status !== 'cancelled';
        });
      case 'completed':
        return bookings.filter(b => {
          const checkOut = new Date(b.checkOutDate);
          return checkOut < now && b.status !== 'cancelled';
        });
      case 'cancelled':
        return bookings.filter(b => b.status === 'cancelled');
      case 'all':
      default:
        return bookings;
    }
  };

  const filteredBookings = getFilteredBookings();

  // Helper function to check if a booking is completed (past checkout date)
  const isBookingCompleted = (booking) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkOut = new Date(booking.checkOutDate);
    checkOut.setHours(0, 0, 0, 0);
    return checkOut < today;
  };

  // Helper function to calculate days remaining for refund
  const getRefundDaysRemaining = (booking) => {
    if (!booking.cancelledAt || booking.refundStatus !== 'pending') {
      return 0;
    }

    const cancelDate = new Date(booking.cancelledAt);
    const today = new Date();
    const refundDate = new Date(cancelDate);
    refundDate.setDate(refundDate.getDate() + 4); // 4 days from cancellation

    const diffTime = refundDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays > 0 ? diffDays : 0;
  };

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  // Count bookings by category
  const counts = {
    all: bookings.length,
    upcoming: bookings.filter(b => {
      const checkIn = new Date(b.checkInDate);
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      return checkIn > now && b.status !== 'cancelled';
    }).length,
    completed: bookings.filter(b => {
      const checkOut = new Date(b.checkOutDate);
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      return checkOut < now && b.status !== 'cancelled';
    }).length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  };

  return (
    <div className="pt-28 md:pt-36 px-6 md:px-16 lg:px-24 xl:px-32 pb-20 bg-slate-50 min-h-screen">
      {isLoading && <Loading fullScreen text="Processing Cancellation..." />}
      <div className="flex flex-col md:flex-row items-center justify-between mb-12">
        <Title
          title="My Bookings"
          subTitle="Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks."
          align="left"
        />
      </div>

      {/* Booking History Tabs */}
      <div className="max-w-6xl mt-8 w-full">
        <div className="flex flex-wrap gap-3 mb-6 border-b border-gray-200 pb-4">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-6 py-2.5 rounded-full font-semibold transition-all ${activeTab === 'all'
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            All Bookings
            <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-white/20">
              {counts.all}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-6 py-2.5 rounded-full font-semibold transition-all ${activeTab === 'upcoming'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            🗓️ Upcoming
            <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-white/20">
              {counts.upcoming}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-6 py-2.5 rounded-full font-semibold transition-all ${activeTab === 'completed'
              ? 'bg-green-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            ✓ Completed
            <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-white/20">
              {counts.completed}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('cancelled')}
            className={`px-6 py-2.5 rounded-full font-semibold transition-all ${activeTab === 'cancelled'
              ? 'bg-red-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            ✕ Cancelled
            <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-white/20">
              {counts.cancelled}
            </span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl w-full text-gray-800">
        {/* Table Header */}
        <div className="hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3">
          <div className="w-1/3">Hotels</div>
          <div className="w-1/3">Date & Timings</div>
          <div className="w-1/3">Payment</div>
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
              {activeTab === 'cancelled' ? '🧤' : activeTab === 'completed' ? '📚' : '✈️'}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              No {activeTab !== 'all' ? activeTab : ''} journeys found
            </h3>
            <p className="text-slate-400 max-w-sm mx-auto text-sm leading-relaxed">
              {activeTab === 'upcoming' && "You don't have any upcoming reservations. Time to plan your next escape!"}
              {activeTab === 'completed' && "Your travel history is a clean slate. Where will you go next?"}
              {activeTab === 'cancelled' && "No cancelled bookings to show. Reliability is our middle name."}
              {activeTab === 'all' && "Your itinerary is empty. Your next great adventure is just a search away!"}
            </p>
            {activeTab === 'all' && (
              <button onClick={() => navigate('/rooms')} className="mt-8 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:scale-105 transition-all">
                Explore Destinations
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {filteredBookings.map((booking) => (
              <div
                key={booking._id}
                onClick={() => handleOpenDetails(booking)}
                className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 cursor-pointer flex flex-col lg:flex-row shadow-sm"
              >
                {/* Image Section */}
                <div className="lg:w-72 h-48 lg:h-auto relative overflow-hidden shrink-0">
                  <img
                    src={booking.room?.images?.[0] || 'https://images.unsplash.com/photo-1611892440504-42a792e24d32'}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white shadow-lg backdrop-blur-md ${booking.status === 'cancelled' ? 'bg-red-500/80' :
                      booking.isPaid ? 'bg-emerald-500/80' : 'bg-amber-500/80'
                      }`}>
                      {booking.status === 'cancelled' ? 'Cancelled' : booking.isPaid ? 'Paid' : 'Payment Due'}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mb-1">{booking.hotel?.city || 'Globe'}</p>
                        <h3 className="text-2xl font-playfair font-black text-slate-800 leading-tight">
                          {booking.hotel?.name || 'Grand Boutique'}
                        </h3>
                        <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
                          <img src={assets.locationFilledIcon} className="w-3" alt="" />
                          {booking.hotel?.address || 'Premium Location'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-slate-800">${booking.totalPrice}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                          {booking.stayDuration || 1} {booking.stayType === 'day/night' ? 'D/N' : booking.stayType || 'Night'}(s) Total
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 py-4 border-y border-slate-50">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Check-In</p>
                        <p className="text-sm font-bold text-slate-700">{new Date(booking.checkInDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Check-Out</p>
                        <p className="text-sm font-bold text-slate-700">{new Date(booking.checkOutDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                      <div className="col-span-2 lg:col-span-1 border-t lg:border-t-0 lg:border-l border-slate-50 pt-4 lg:pt-0 lg:pl-6">
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Reservation For</p>
                        <p className="text-sm font-bold text-slate-700">{booking.guests || 1} {booking.guests > 1 ? 'Guests' : 'Guest'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${booking.status === 'cancelled' ? 'bg-red-500' : booking.isPaid ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Status: <span className={booking.status === 'cancelled' ? 'text-red-500' : booking.isPaid ? 'text-emerald-500' : 'text-amber-500 italic'}>
                          {booking.status === 'cancelled' ? 'Revoked' : booking.isPaid ? 'Confirmed' : 'Pending Authorization'}
                        </span>
                      </p>
                    </div>

                    <div className="flex gap-3">
                      {!booking.isPaid && booking.status !== 'cancelled' && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handlePayNow(booking); }}
                          className="bg-indigo-600 text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-colors"
                        >
                          Secure Booking
                        </button>
                      )}
                      <button className="bg-slate-50 text-slate-600 text-xs font-bold px-6 py-2.5 rounded-full hover:bg-slate-100 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedBooking && (
        <PaymentModal
          booking={selectedBooking}
          onClose={() => {
            setShowPaymentModal(false);
            setSelectedBooking(null);
          }}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {/* Booking Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Booking Details</h2>
                  <p className="text-indigo-100 text-sm">Booking ID: {selectedBooking._id.slice(-8)}</p>
                </div>
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    setSelectedBooking(null);
                  }}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Hotel & Room Info */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-2xl">🏨</span>
                  Hotel & Room Information
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hotel:</span>
                    <span className="font-semibold text-gray-900">{selectedBooking.hotel?.name || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Room Type:</span>
                    <span className="font-semibold text-gray-900">{selectedBooking.room?.roomType || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-semibold text-gray-900">{selectedBooking.hotel?.address || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guests:</span>
                    <span className="font-semibold text-gray-900">{selectedBooking.guests} {selectedBooking.guests === 1 ? 'Guest' : 'Guests'}</span>
                  </div>
                </div>
              </div>

              {/* Booking Dates */}
              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-2xl">📅</span>
                  Booking Dates
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Check-In</p>
                    <p className="font-bold text-gray-900">
                      {new Date(selectedBooking.checkInDate).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Check-Out</p>
                    <p className="font-bold text-gray-900">
                      {new Date(selectedBooking.checkOutDate).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-green-50 rounded-xl p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-2xl">💰</span>
                  Payment Information
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Amount:</span>
                    <span className="font-bold text-2xl text-gray-900">${selectedBooking.totalPrice}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Payment Status:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${selectedBooking.isPaid ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                      }`}>
                      {selectedBooking.isPaid ? '✓ Paid' : '✗ Unpaid'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span className="font-semibold text-gray-900">{selectedBooking.paymentMethod}</span>
                  </div>
                </div>
              </div>

              {/* Booking Status */}
              <div className="bg-purple-50 rounded-xl p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-2xl">📋</span>
                  Booking Status
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Status:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${selectedBooking.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      selectedBooking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                      {selectedBooking.status}
                    </span>
                  </div>

                  {/* Refund Status */}
                  {selectedBooking.status === 'cancelled' && selectedBooking.refundStatus && selectedBooking.refundStatus !== 'none' && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Refund Status:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2 ${selectedBooking.refundStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                        }`}>
                        {selectedBooking.refundStatus === 'pending' && (
                          <>
                            <div className="h-2 w-2 rounded-full bg-yellow-500 animate-pulse"></div>
                            {(() => {
                              const daysRemaining = getRefundDaysRemaining(selectedBooking);
                              if (daysRemaining === 0) {
                                return "Processing Soon";
                              } else if (daysRemaining === 1) {
                                return "1 day remaining";
                              } else {
                                return `${daysRemaining} days remaining`;
                              }
                            })()}
                          </>
                        )}
                        {selectedBooking.refundStatus === 'processed' && (
                          <>
                            <div className="h-2 w-2 rounded-full bg-green-500"></div>
                            Refund Processed
                          </>
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                {!selectedBooking.isPaid && selectedBooking.status !== 'cancelled' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDetailsModal(false);
                      handlePayNow(selectedBooking);
                    }}
                    className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    💳 Pay Now
                  </button>
                )}

                {selectedBooking.status !== 'cancelled' && !isBookingCompleted(selectedBooking) && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCancelBooking(selectedBooking._id);
                    }}
                    className="flex-1 px-6 py-3 bg-yellow-500 text-white rounded-xl font-semibold hover:bg-yellow-600 transition-all shadow-lg hover:shadow-xl"
                  >
                    ⚠️ Cancel Booking
                  </button>
                )}

                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    setSelectedBooking(null);
                  }}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyBookings
