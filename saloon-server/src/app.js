const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173' }));

// Placeholder routes — we'll build these fully in Phase 3
app.use('/api/auth',     require('./routes/auth.routes'));
app.use('/api/services', require('./routes/service.routes'));
app.use('/api/bookings', require('./routes/booking.routes'));
app.use('/api/admin',    require('./routes/admin.routes'));

app.get('/', (req, res) => {
  res.json({ message: 'Saloon API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});