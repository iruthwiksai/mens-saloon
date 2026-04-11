const router = require('express').Router();
const pool = require('../db/index');

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, speciality FROM staff WHERE is_available = 1'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;