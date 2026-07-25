const Transaction = require('../models/Transaction');
const InventoryItem = require('../models/InventoryItem');

// POST /api/transactions (admin only) - also updates item quantity
exports.createTransaction = async (req, res) => {
  try {
    const { item, type, quantity, notes } = req.body;

    const inventoryItem = await InventoryItem.findById(item);
    if (!inventoryItem) return res.status(404).json({ message: 'Item not found' });

    if (type === 'stock-out' && inventoryItem.quantity < quantity) {
      return res.status(400).json({ message: 'Not enough stock available' });
    }

    inventoryItem.quantity += type === 'stock-in' ? Number(quantity) : -Number(quantity);
    await inventoryItem.save();

    const transaction = await Transaction.create({
      item,
      type,
      quantity,
      notes,
      performedBy: req.user.id,
    });

    res.status(201).json(transaction);
  } catch (err) {
    res.status(400).json({ message: 'Failed to record transaction', error: err.message });
  }
};

// GET /api/transactions
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate('item', 'name sku')
      .populate('performedBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch transactions', error: err.message });
  }
};

// GET /api/transactions/item/:itemId
exports.getTransactionsByItem = async (req, res) => {
  try {
    const transactions = await Transaction.find({ item: req.params.itemId })
      .populate('performedBy', 'name')
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch item transactions', error: err.message });
  }
};
