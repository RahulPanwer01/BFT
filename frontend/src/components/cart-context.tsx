"use client";

import { createContext, useContext, useEffect, useState } from "react";

type CartItem = {
  sku: string;
  name: string;
  price: number;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  updateQuantity: (sku: string, quantity: number) => void;
  removeItem: (sku: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const raw = window.localStorage.getItem("nw-cart");
    if (raw) {
      setItems(JSON.parse(raw) as CartItem[]);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("nw-cart", JSON.stringify(items));
  }, [items]);

  const addItem = (item: Omit<CartItem, "quantity">) => {
    setItems((current) => {
      const match = current.find((entry) => entry.sku === item.sku);
      if (match) {
        return current.map((entry) =>
          entry.sku === item.sku ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...current, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (sku: string, quantity: number) => {
    setItems((current) =>
      current
        .map((entry) => (entry.sku === sku ? { ...entry, quantity } : entry))
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (sku: string) => {
    setItems((current) => current.filter((entry) => entry.sku !== sku));
  };

  return (
    <CartContext.Provider value={{ items, addItem, updateQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
