const express = require('express');
const router = express.Router();
const { getSummary, getTrends } = require('../controllers/dashboardController');
const protect = require('../middleware/auth');

router.get('/summary', protect, getSummary);
router.get('/trends', protect, getTrends);

module.exports = router;
