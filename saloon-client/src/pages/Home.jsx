import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gray-900 text-white min-h-screen flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-5xl font-bold mb-4">
          Look Sharp. <span className="text-yellow-400">Feel Confident.</span>
        </h1>
        <p className="text-gray-400 text-lg mb-8 max-w-xl">
          Premium grooming services for the modern man. Book your appointment in seconds.
        </p>
        <div className="flex gap-4">
          <Link
            to="/book"
            className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-300"
          >
            Book Now
          </Link>
          <Link
            to="/services"
            className="border border-yellow-400 text-yellow-400 px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-400 hover:text-gray-900"
          >
            Our Services
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16 px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { icon: '✂', title: 'Expert Barbers', desc: 'Trained professionals with years of experience' },
            { icon: '📅', title: 'Easy Booking', desc: 'Book your slot online in under a minute' },
            { icon: '⭐', title: 'Premium Service', desc: 'Top quality products and grooming techniques' },
          ].map((item) => (
            <div key={item.title} className="text-center p-6 rounded-xl shadow-md border">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}