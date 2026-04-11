import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-yellow-400">
        ✂ Men's Saloon
      </Link>

      <div className="flex gap-6 items-center">
        <Link to="/services" className="hover:text-yellow-400">Services</Link>

        {user ? (
          <>
            <Link to="/book" className="hover:text-yellow-400">Book</Link>
            <Link to="/my-bookings" className="hover:text-yellow-400">My Bookings</Link>
            {user.role === 'admin' && (
              <Link to="/admin" className="hover:text-yellow-400">Admin</Link>
            )}
            <button
              onClick={handleLogout}
              className="bg-yellow-400 text-gray-900 px-4 py-1 rounded font-semibold hover:bg-yellow-300"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-yellow-400">Login</Link>
            <Link
              to="/register"
              className="bg-yellow-400 text-gray-900 px-4 py-1 rounded font-semibold hover:bg-yellow-300"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}