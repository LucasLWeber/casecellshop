import { createContext, useContext, useState, type ReactNode } from 'react';
import type { IProduct } from '../models/product.model';

export interface CartEntry {
  product: IProduct;
  quantity: number;
}

interface CartContextType {
  items: CartEntry[];
  addItem: (product: IProduct) => void;
  removeItem: (sku: string) => void;
  updateQuantity: (sku: string, delta: number) => void;
  clearCart: () => void;
  itemCount: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);

  const addItem = (product: IProduct) => {
    setItems((prev) => {
      const existing = prev.find((e) => e.product.sku === product.sku);
      if (existing) {
        return prev.map((e) =>
          e.product.sku === product.sku ? { ...e, quantity: e.quantity + 1 } : e,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeItem = (sku: string) => {
    setItems((prev) => prev.filter((e) => e.product.sku !== sku));
  };

  const updateQuantity = (sku: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((e) => (e.product.sku === sku ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0),
    );
  };

  const clearCart = () => setItems([]);

  const itemCount = items.reduce((acc, e) => acc + e.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
