const router = require('express').Router();
router.get('/test', (req, res) => res.json({ route: 'bookings works' }));
module.exports = router;