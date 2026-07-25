require("dotenv").config();
const mongoose = require("mongoose");
const InventoryItem = require("../models/InventoryItem");

const seedItems = [
  {
    name: "Hydraulic Pump Assembly",
    sku: "FLT-HYD-001",
    category: "Hydraulics",
    quantity: 14,
    unitPrice: 1250,
    supplier: "Atlas Industrial Supplies",
    location: "WH-A1",
    minStockLevel: 8,
  },
  {
    name: "ECU Control Module",
    sku: "FLT-ECU-017",
    category: "Electronics",
    quantity: 6,
    unitPrice: 1890,
    supplier: "Nexon Systems",
    location: "WH-B3",
    minStockLevel: 10,
  },
  {
    name: "Brake Pad Set - Heavy Duty",
    sku: "FLT-BRK-233",
    category: "Brakes",
    quantity: 42,
    unitPrice: 220,
    supplier: "TorqueParts Co.",
    location: "WH-C2",
    minStockLevel: 20,
  },
  {
    name: "Coolant Sensor",
    sku: "FLT-SNS-091",
    category: "Sensors",
    quantity: 9,
    unitPrice: 78,
    supplier: "SignalWorks",
    location: "WH-B1",
    minStockLevel: 12,
  },
  {
    name: "Transmission Filter Kit",
    sku: "FLT-TRN-054",
    category: "Transmission",
    quantity: 27,
    unitPrice: 145,
    supplier: "DriveCore",
    location: "WH-D4",
    minStockLevel: 10,
  },
  {
    name: "Fleet Telematics Antenna",
    sku: "FLT-TLM-311",
    category: "Telematics",
    quantity: 11,
    unitPrice: 310,
    supplier: "OrbitConnect",
    location: "WH-E2",
    minStockLevel: 7,
  },
];

async function seedInventory() {
  try {
    const uri =
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/fleet-inventory";
    await mongoose.connect(uri);

    for (const item of seedItems) {
      await InventoryItem.updateOne(
        { sku: item.sku },
        { $set: item },
        { upsert: true },
      );
    }

    const total = await InventoryItem.countDocuments();
    console.log(`Seed complete. Total inventory items: ${total}`);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedInventory();
