import type { IProduct } from "./product.model";

export interface ICheckout {
  items: IProduct[];
  total: string;
  order: string;
}

