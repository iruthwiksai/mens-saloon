const router = require('express').Router();
const { getAllBookings, updateBookingStatus } = require('../controllers/admin.controller');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware');

// Both verifyToken AND verifyAdmin required
router.get('/bookings',         verifyToken, verifyAdmin, getAllBookings);
router.patch('/bookings/:id',   verifyToken, verifyAdmin, updateBookingStatus);

module.exports = router;