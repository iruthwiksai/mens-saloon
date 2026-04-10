const router = require('express').Router();
router.get('/test', (req, res) => res.json({ route: 'admin works' }));
module.exports = router;