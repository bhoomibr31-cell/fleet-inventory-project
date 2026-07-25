const mongoose = require('mongoose');

const inventoryItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, trim: true }, // e.g. "Engine Parts", "Electronics"
    quantity: { type: Number, required: true, default: 0, min: 0 },
    unitPrice: { type: Number, required: true, default: 0, min: 0 },
    supplier: { type: String, trim: true },
    location: { type: String, trim: true }, // e.g. warehouse/bin location
    minStockLevel: { type: Number, default: 10 }, // triggers "low stock" flag
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// Virtual: quick flag for dashboard/low-stock queries
inventoryItemSchema.virtual('isLowStock').get(function () {
  return this.quantity <= this.minStockLevel;
});

inventoryItemSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('InventoryItem', inventoryItemSchema);
