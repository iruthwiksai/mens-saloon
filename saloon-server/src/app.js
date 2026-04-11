require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./db/index');

const app = express();

app.use(express.json());
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://mens-saloon.vercel.app' // we'll update this with real URL later
  ]
}));

app.use('/api/auth',     require('./routes/auth.routes'));
app.use('/api/services', require('./routes/service.routes'));
app.use('/api/bookings', require('./routes/booking.routes'));
app.use('/api/admin',    require('./routes/admin.routes'));
app.use('/api/staff', require('./routes/staff.routes'));

app.get('/', (req, res) => {
  res.json({ message: 'Saloon API is running' });
});

// Test DB then start server
pool.getConnection()
  .then(conn => {
    console.log('MySQL connected successfully');
    conn.release();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('MySQL connection failed:', err.message);
    process.exit(1);
  });