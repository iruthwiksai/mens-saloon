const pool = require('../db/index');

const getAllBookings = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT b.id, b.booking_date, b.booking_time, b.status, b.notes,
              u.name AS customer, u.email,
              s.name AS service, s.price,
              st.name AS staff
       FROM bookings b
       JOIN users    u  ON b.user_id    = u.id
       JOIN services s  ON b.service_id = s.id
       JOIN staff    st ON b.staff_id   = st.id
       ORDER BY b.booking_date DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const allowed = ['pending', 'confirmed', 'completed', 'cancelled'];
  if (!allowed.includes(status))
    return res.status(400).json({ error: 'Invalid status value' });

  try {
    await pool.execute(
      'UPDATE bookings SET status = ? WHERE id = ?',
      [status, id]
    );
    res.json({ message: `Booking ${id} updated to ${status}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllBookings, updateBookingStatus };