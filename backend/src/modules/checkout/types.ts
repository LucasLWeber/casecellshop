import { Product } from "../products/types";

export interface Checkout {
  items: Product[]
  total: string
  order: string
}