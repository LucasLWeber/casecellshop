import type { IProduct } from "../models/product.model";
import { api } from "./api";

export async function listProducts() {
  const res = await api.get<IProduct[]>("/products");
  return res.data;
}

export async function listEspecificProduct(sku: string) {
  const res = await api.get<IProduct>(`/products/${sku}`);
  return res.data;
}
