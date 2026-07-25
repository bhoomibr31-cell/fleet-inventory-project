const express = require('express');
const router = express.Router();
const {
  createTransaction,
  getTransactions,
  getTransactionsByItem,
} = require('../controllers/transactionController');
const protect = require('../middleware/auth');
const checkRole = require('../middleware/role');

router.get('/', protect, getTransactions);
router.get('/item/:itemId', protect, getTransactionsByItem);
router.post('/', protect, checkRole('admin'), createTransaction);

module.exports = router;
