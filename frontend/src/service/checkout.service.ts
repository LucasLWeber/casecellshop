import type { ICart } from "../models/cart.model";
import type { ICheckout } from "../models/checkout.model";
import { api } from "./api";

export async function createCheckout(data: ICart[]) {
  const res = await api.post<ICheckout>("/checkout", data);
  return res.data;
}
