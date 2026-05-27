export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  quantity_in_stock: number;
  color: string;
  unit_price: number;
  formated_unit_price: string;
  image_url: string;
  created_at: Date;
  updated_at: Date | null;
  deleted_at: Date | null;
}

export interface ProductDatabase {
  id: string;
  sku: string;
  name: string;
  description: string;
  quantity_in_stock: number;
  color: string;
  unit_price: number;
  image_url: string;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
}
