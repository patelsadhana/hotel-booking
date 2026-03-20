import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Title from "../../components/Title";
import { useAppContext } from '../../context/AppContext';

const ListRoom = () => {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const { axios, getToken, user } = useAppContext()

  //Fetch Rooms of the Hotel Owner
  const fetchRooms = async () => {
    try {
      setLoading(true)
      const { data } = await axios.get("/api/rooms/owner", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })
      if (data.success) {
        setRooms(data.rooms)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  //Toggle Availability of the Room
  const toggleAvailability = async (roomId) => {
    try {
      const { data } = await axios.post('/api/rooms/toggle-availability', { roomId },
        { headers: { Authorization: `Bearer ${await getToken()}` } })
      if (data.success) {
        toast.success(data.message)
        fetchRooms()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (user) {
      fetchRooms()
    }
  }, [user])

  if (loading && rooms.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Title
        align="left"
        font="outfit"
        title="Inventory Management"
        subTitle="Manage your listings: Keep your room status, amenities, and nightly rates up-to-date to ensure the highest guest satisfaction."
      />

      <div className="mt-10 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">All Registered Rooms</h2>
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase">
            {rooms.length} Total
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="py-4 px-6 font-bold">Room Detail</th>
                <th className="py-4 px-6 font-bold max-sm:hidden">Amenities</th>
                <th className="py-4 px-6 font-bold text-center">Price / Night</th>
                <th className="py-4 px-6 font-bold text-center">Visibility</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-50">
              {rooms.length > 0 ? rooms.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                        {item.images && item.images[0] ? (
                          <img src={item.images[0]} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <p className="font-bold text-slate-800 text-base">{item.roomType}</p>
                    </div>
                  </td>
                  <td className="py-5 px-6 max-sm:hidden">
                    <div className="flex flex-wrap gap-1.5 max-w-[240px]">
                      {item.amenities.map((facility, fIdx) => (
                        <span key={fIdx} className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full border border-slate-200 uppercase font-medium">
                          {facility}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="py-5 px-6 text-center font-bold text-slate-800">
                    <span className="text-emerald-600">$</span>{item.pricePerNight}
                  </td>

                  <td className="py-5 px-6 text-center">
                    <label className="relative inline-flex items-center cursor-pointer group">
                      <input
                        onChange={() => toggleAvailability(item._id)}
                        type="checkbox"
                        className="sr-only peer"
                        checked={item.isAvailable}
                      />
                      <div className="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-emerald-500 shadow-inner"></div>
                      <span className="ml-3 text-xs font-bold uppercase transition-colors text-slate-400 peer-checked:text-emerald-600">
                        {item.isAvailable ? 'Public' : 'Hidden'}
                      </span>
                    </label>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="4" className="py-20 text-center">
                    <div className="flex flex-col items-center opacity-40">
                      <svg className="w-16 h-16 mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      <p className="text-slate-500 font-medium">No rooms listed yet</p>
                      <p className="text-xs text-slate-400 mt-1">Start by adding your first room to welcome guests.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ListRoom;
