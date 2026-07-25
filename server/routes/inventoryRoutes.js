const express = require('express');
const router = express.Router();
const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} = require('../controllers/inventoryController');
const protect = require('../middleware/auth');
const checkRole = require('../middleware/role');

router.get('/', protect, getItems);
router.get('/:id', protect, getItemById);
router.post('/', protect, checkRole('admin'), createItem);
router.put('/:id', protect, checkRole('admin'), updateItem);
router.delete('/:id', protect, checkRole('admin'), deleteItem);

module.exports = router;
