export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  quantity_in_stock: number;
  color: string;
  unit_price: number;
  image_url: string;
  created_at: Date;
  updated_at: Date | null;
  deleted_at: Date | null;
}
