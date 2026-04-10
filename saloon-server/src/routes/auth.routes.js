const router = require('express').Router();
router.get('/test', (req, res) => res.json({ route: 'auth works' }));
module.exports = router;