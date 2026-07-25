const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'InventoryItem', required: true },
    type: { type: String, enum: ['stock-in', 'stock-out'], required: true },
    quantity: { type: Number, required: true, min: 1 },
    performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true } // createdAt used for trend charts
);

module.exports = mongoose.model('Transaction', transactionSchema);
