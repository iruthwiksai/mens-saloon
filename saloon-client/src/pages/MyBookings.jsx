import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function MyBookings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    API.get('/bookings/my')
      .then(res => setBookings(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = {
    pending:   'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500">Loading your bookings...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-8">
      <h1 className="text-4xl font-bold text-center mb-12">My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="text-center text-gray-500">
          <p className="text-lg mb-4">You have no bookings yet.</p>
          <button
            onClick={() => navigate('/book')}
            className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300"
          >
            Book Now
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {bookings.map(b => (
            <div key={b.id} className="bg-white rounded-xl shadow-md p-6 border">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h2 className="text-xl font-bold">{b.service}</h2>
                  <p className="text-gray-500">with {b.staff}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColor[b.status]}`}>
                  {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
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
                <p className="mt-3 text-sm text-gray-400 italic">Note: {b.notes}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}