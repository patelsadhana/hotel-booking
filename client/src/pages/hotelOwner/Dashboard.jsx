import { useEffect, useState } from "react";
import { assets, dashboardDummyData } from "../../assets/assets";
import Title from "../../components/Title";
import { useAppContext } from "../../context/AppContext";

const Dashboard = () => {
  const { axios, getToken, user, navigate } = useAppContext();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch dashboard data from API
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const token = await getToken();
      const { data } = await axios.get("/api/booking/hotel", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) {
        setDashboardData(data.dashboardData);
      } else {
        setDashboardData({
          totalBookings: 0,
          totalRevenue: 0,
          bookings: []
        });
      }
    } catch (error) {
      console.error(error);
      setDashboardData({
        totalBookings: 0,
        totalRevenue: 0,
        bookings: []
      });
    } finally {
      setTimeout(() => setLoading(false), 800);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }

    const handleSync = () => fetchDashboardData();
    window.addEventListener('user-data-synced', handleSync);
    return () => window.removeEventListener('user-data-synced', handleSync);
  }, [user]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <p className="text-slate-400 font-medium animate-pulse">Syncing Business Data...</p>
      </div>
    );
  }

  const data = dashboardData || dashboardDummyData;

  // Categorize bookings for cleaner visualization
  const upcomingBookings = data.bookings.filter(b => new Date(b.checkInDate) > new Date());
  const activeBookings = data.bookings.filter(b => new Date(b.checkInDate) <= new Date() && new Date(b.checkOutDate) >= new Date());
  const pastBookings = data.bookings.filter(b => new Date(b.checkOutDate) < new Date());

  return (
    <div className="px-2 md:px-6 py-4 animate-slide-up">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex-1">
          <Title
            align="left"
            font="outfit"
            title="Premium Insights"
            subTitle="Your Property's Command Center: Real-time analytics, guest flow, and revenue distribution."
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/owner/add-room')}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-200 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add New Suite
          </button>
        </div>
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
        {/* Total Bookings Card */}
        <div className="group relative overflow-hidden bg-white p-1 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 transition-all hover:shadow-2xl hover:border-blue-200">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
          <div className="relative p-6">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
              <img src={assets.totalBookingIcon} alt="" className="h-6 w-6" />
            </div>
            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Total Reservations</p>
            <div className="flex items-baseline gap-2">
              <h2 className="text-4xl font-black text-slate-800">{data.totalBookings}</h2>
              <span className="text-xs font-bold text-blue-500">Vol.</span>
            </div>
          </div>
        </div>

        {/* Net Revenue Card */}
        <div className="group relative overflow-hidden bg-white p-1 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 transition-all hover:shadow-2xl hover:border-emerald-200">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
          <div className="relative p-6">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 shadow-sm border border-emerald-50">
              <img src={assets.totalRevenueIcon} alt="" className="h-6 w-6" />
            </div>
            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Total Revenue Earned</p>
            <div className="flex items-baseline gap-2">
              <h2 className="text-4xl font-black text-slate-800">${data.totalRevenue.toLocaleString()}</h2>
              <span className="text-xs font-bold text-emerald-500 mt-1">USD</span>
            </div>
          </div>
        </div>

        {/* Occupancy Status Card */}
        <div className="group relative overflow-hidden bg-white p-1 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 transition-all hover:shadow-2xl hover:border-indigo-200 lg:col-span-2 md:col-span-1">
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-indigo-50/50 rounded-full -mr-24 -mb-24 blur-2xl"></div>
          <div className="relative p-6 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-4">Stay Overview</p>
              <div className="flex gap-6">
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-slate-800">{upcomingBookings.length}</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase">Upcoming</span>
                </div>
                <div className="w-px h-10 bg-slate-100"></div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-blue-600">{activeBookings.length}</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase">Live Now</span>
                </div>
                <div className="w-px h-10 bg-slate-100"></div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-slate-800">{pastBookings.length}</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase">Completed</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => navigate('/owner/list-room')}
              className="bg-slate-50 hover:bg-slate-100 text-slate-800 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border border-slate-200 active:scale-95"
            >
              Manage Inventory
            </button>
          </div>
        </div>
      </div>

      {/* Main Ledger Section */}
      <div className="bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 border border-slate-50 overflow-hidden mb-12">
        <div className="px-8 py-8 border-b border-slate-50 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-10 bg-blue-600 rounded-full shadow-lg shadow-blue-200"></div>
            <div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Financial Ledger</h2>
              <p className="text-slate-400 text-xs font-medium">Detailed audit of all bookings and their respective statuses.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
            <button className="px-4 py-2 bg-white text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-lg shadow-sm">All Time</button>
            <button className="px-4 py-2 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-slate-600 transition-colors">By Quarter</button>
          </div>
        </div>

        <div className="overflow-x-auto px-4 pb-4">
          <table className="w-full text-left border-separate border-spacing-y-4">
            <thead>
              <tr className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <th className="py-4 px-6">Guest Profile</th>
                <th className="py-4 px-6">Accommodation Details</th>
                <th className="py-4 px-6">Financial Value</th>
                <th className="py-4 px-6 text-center">Current Status</th>
                <th className="py-4 px-6 text-center">Settlement</th>
              </tr>
            </thead>
            <tbody>
              {data.bookings.length > 0 ? data.bookings.map((item, index) => (
                <tr key={index} className="group transition-all hover:-translate-y-1">
                  <td className="py-5 px-6 bg-slate-50/50 rounded-l-2xl border-y border-l border-slate-100/50 group-hover:bg-blue-50/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center font-black text-blue-600 shadow-sm overflow-hidden">
                        {item.user?.image ? <img src={item.user.image} alt="" className="w-full h-full object-cover" /> : item.user?.username?.charAt(0) || '?'}
                      </div>
                      <div>
                        <p className="font-black text-slate-800 text-sm tracking-tight">{item.user?.username || 'Unknown Guest'}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{item.user?.email || 'No Email'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-6 bg-slate-50/50 border-y border-slate-100/50 group-hover:bg-blue-50/30 transition-colors">
                    <p className="text-slate-800 text-sm font-black">{item.room?.roomType || 'Standard Room'}</p>
                    <p className="text-[10px] text-slate-400 font-bold">Stay ID: #{item._id?.slice(-6).toUpperCase()}</p>
                  </td>
                  <td className="py-5 px-6 bg-slate-50/50 border-y border-slate-100/50 group-hover:bg-blue-50/30 transition-colors">
                    <p className="font-black text-slate-800 text-base">${item.totalPrice.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Gross Value</p>
                  </td>
                  <td className="py-5 px-6 bg-slate-50/50 border-y border-slate-100/50 group-hover:bg-blue-50/30 transition-colors text-center">
                    <span className={`inline-flex px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-sm ${item.status === 'confirmed' ? "bg-emerald-500 text-white shadow-emerald-200" :
                      item.status === 'cancelled' ? "bg-rose-500 text-white shadow-rose-200" :
                        "bg-amber-400 text-white shadow-amber-200"
                      }`}>
                      {item.status || 'Confirmed'}
                    </span>
                  </td>
                  <td className="py-5 px-6 bg-slate-50/50 rounded-r-2xl border-y border-r border-slate-100/50 group-hover:bg-blue-50/30 transition-colors text-center">
                    <div className="flex flex-col items-center">
                      <div className={`w-2 h-2 rounded-full mb-1 ${item.isPaid ? 'bg-emerald-500 shadow-lg shadow-emerald-200' : 'bg-slate-300'}`} />
                      <span className={`text-[10px] font-black uppercase tracking-tighter ${item.isPaid ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {item.isPaid ? 'Settled' : 'Pending'}
                      </span>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="py-32 text-center">
                    <div className="flex flex-col items-center max-w-sm mx-auto">
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8 relative">
                        <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-20"></div>
                        <img src={assets.totalBookingIcon} alt="" className="h-10 grayscale opacity-40 relative z-10" />
                      </div>
                      <p className="text-slate-800 font-black text-xl mb-2">Command Center Ready</p>
                      <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                        The property data pipeline is active. Once a guest initiates a reservation, their financial profile and stay details will populate here automatically.
                      </p>
                      <button
                        onClick={() => navigate('/owner/add-room')}
                        className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] px-10 py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
                      >
                        Launch First Suite
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
