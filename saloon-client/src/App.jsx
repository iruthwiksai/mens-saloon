import { BrowserRouter, Routes, Route } from 'react-router-dom';

function Home()       { return <h1>Home — Men's Saloon</h1>; }
function Services()   { return <h1>Services</h1>; }
function Booking()    { return <h1>Book Appointment</h1>; }
function Login()      { return <h1>Login</h1>; }
function Register()   { return <h1>Register</h1>; }
function MyBookings() { return <h1>My Bookings</h1>; }
function Admin()      { return <h1>Admin Panel</h1>; }

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/services"    element={<Services />} />
        <Route path="/book"        element={<Booking />} />
        <Route path="/login"       element={<Login />} />
        <Route path="/register"    element={<Register />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/admin"       element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;