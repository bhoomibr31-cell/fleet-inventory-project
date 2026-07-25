export interface InventoryItem {
  _id?: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  unitPrice: number;
  supplier?: string;
  location?: string;
  minStockLevel: number;
  isLowStock?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
