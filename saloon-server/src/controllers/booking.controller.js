const pool = require('../db/index');

const createBooking = async (req, res) => {
  const { service_id, staff_id, booking_date, booking_time, notes } = req.body;
  const user_id = req.user.id;

  if (!service_id || !staff_id || !booking_date || !booking_time)
    return res.status(400).json({ error: 'All fields are required' });

  try {
    const [conflict] = await pool.execute(
      `SELECT id FROM bookings 
       WHERE staff_id = ? AND booking_date = ? AND booking_time = ?
       AND status != 'cancelled'`,
      [staff_id, booking_date, booking_time]
    );

    if (conflict.length > 0)
      return res.status(409).json({ error: 'That time slot is already booked' });

    const [result] = await pool.execute(
      `INSERT INTO bookings (user_id, service_id, staff_id, booking_date, booking_time, notes)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [user_id, service_id, staff_id, booking_date, booking_time, notes || null]
    );

    res.status(201).json({ message: 'Booking created', bookingId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getMyBookings = async (req, res) => {
  const user_id = req.user.id;

  try {
    const [rows] = await pool.execute(
      `SELECT b.id, b.booking_date, b.booking_time, b.status, b.notes,
              s.name AS service, s.price, s.duration_mins,
              st.name AS staff
       FROM bookings b
       JOIN services s  ON b.service_id = s.id
       JOIN staff st    ON b.staff_id   = st.id
       WHERE b.user_id = ?
       ORDER BY b.booking_date DESC, b.booking_time DESC`,
      [user_id]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createBooking, getMyBookings };