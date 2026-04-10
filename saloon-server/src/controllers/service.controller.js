const pool = require('../db/index');

const getAllServices = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM services WHERE is_active = 1');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllServices };