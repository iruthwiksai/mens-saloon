import { useEffect, useState } from 'react';
import API from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/services')
      .then(res => setServices(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500 text-lg">Loading services...</p>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen py-16 px-8">
      <h1 className="text-4xl font-bold text-center mb-4">Our Services</h1>
      <p className="text-center text-gray-500 mb-12">
        Professional grooming for the modern man
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map(service => (
          <div
            key={service.id}
            className="bg-white rounded-xl shadow-md p-6 border hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-xl font-bold">{service.name}</h2>
              <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-bold">
                ₹{service.price}
              </span>
            </div>
            <p className="text-gray-500 mb-4">{service.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">⏱ {service.duration_mins} mins</span>
              <button
                onClick={() => navigate('/book')}
                className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-700"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}