export interface IProduct {
  id: string;
  sku: string;
  name: string;
  description: string;
  quantity_in_stock: number;
  color: string;
  unit_price: number;
  formated_unit_price: string;
  image_url: number;
  created_at: Date;
  updated_at: Date | null;
  deleted_at: Date | null;
}
