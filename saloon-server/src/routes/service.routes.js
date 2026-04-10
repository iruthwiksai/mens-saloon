const router = require('express').Router();
router.get('/test', (req, res) => res.json({ route: 'services works' }));
module.exports = router;
