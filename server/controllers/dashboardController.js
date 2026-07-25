const InventoryItem = require('../models/InventoryItem');
const Transaction = require('../models/Transaction');

// GET /api/dashboard/summary - top-level KPI cards
exports.getSummary = async (req, res) => {
  try {
    const items = await InventoryItem.find();
    const totalItems = items.length;
    const totalStockValue = items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
    const lowStockCount = items.filter((i) => i.quantity <= i.minStockLevel).length;

    const categoryBreakdown = await InventoryItem.aggregate([
      { $group: { _id: '$category', totalQuantity: { $sum: '$quantity' }, count: { $sum: 1 } } },
    ]);

    res.json({ totalItems, totalStockValue, lowStockCount, categoryBreakdown });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch summary', error: err.message });
  }
};

// GET /api/dashboard/trends - stock-in vs stock-out over last 30 days, for Plotly line/bar charts
exports.getTrends = async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const trends = await Transaction.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            type: '$type',
          },
          totalQuantity: { $sum: '$quantity' },
        },
      },
      { $sort: { '_id.date': 1 } },
    ]);

    res.json(trends);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch trends', error: err.message });
  }
};
