import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') { navigate('/'); return; }
    fetchBookings();
  }, []);

  const fetchBookings = () => {
    API.get('/admin/bookings')
      .then(res => setBookings(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/admin/bookings/${id}`, { status });
      setBookings(prev =>
        prev.map(b => b.id === id ? { ...b, status } : b)
      );
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const statusColor = {
    pending:   'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500">Loading bookings...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-8">
      <h1 className="text-4xl font-bold text-center mb-4">Admin Panel</h1>
      <p className="text-center text-gray-500 mb-12">
        Manage all bookings — {bookings.length} total
      </p>

      <div className="max-w-5xl mx-auto space-y-4">
        {bookings.map(b => (
          <div key={b.id} className="bg-white rounded-xl shadow-md p-6 border">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold">{b.service}</h2>
                <p className="text-gray-500">
                  {b.customer} ({b.email}) — with {b.staff}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColor[b.status]}`}>
                {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
              <div>
                <p className="font-semibold">Date</p>
                <p>{new Date(b.booking_date).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</p>
              </div>
              <div>
                <p className="font-semibold">Time</p>
                <p>{b.booking_time.slice(0, 5)}</p>
              </div>
              <div>
                <p className="font-semibold">Price</p>
                <p>₹{b.price}</p>
              </div>
            </div>

            {b.notes && (
              <p className="text-sm text-gray-400 italic mb-4">Note: {b.notes}</p>
            )}

            {/* Status controls */}
            <div className="flex gap-2 flex-wrap">
              {['pending', 'confirmed', 'completed', 'cancelled'].map(s => (
                <button
                  key={s}
                  onClick={() => updateStatus(b.id, s)}
                  disabled={b.status === s}
                  className={`px-4 py-1 rounded-lg text-sm font-semibold border transition
                    ${b.status === s
                      ? 'bg-gray-900 text-white border-gray-900 cursor-default'
                      : 'border-gray-300 hover:bg-gray-100'
                    }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}