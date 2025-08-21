"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type CartItem = {
  id: number;
  name: string;
  price: number | string;
  quantity: number;
  duration: number;
};

type CartContextType = {
  cartItems: CartItem[];
  cartPrice: number;
  cartDuration: number;
  addCartItem: (newItem: Omit<CartItem, "quantity">) => void;
  increaseCartItem: (id: number) => void;
  decreaseCartItem: (id: number) => void;
  removeCartItem: (id: number) => void;
  clearCart: () => void;
  refresh: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [price, setPrice] = useState(0);
  const [duration, setDuration] = useState(0);

  async function refresh() {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (!res.ok) return;
      const cart = await res.json();
      const its = (cart.items as CartItem[]) || [];
      setItems(its);
      setPrice(typeof cart.total_value === "number" ? Number(cart.total_value.toFixed(2)) : 0);
      setDuration(typeof cart.duration === "number" ? cart.duration : 0);
    } catch (e) {
      console.error("Failed to load cart", e);
    }
  }

  async function mutate(body: any) {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) return;
      const cart = await res.json();
      const its = (cart.items as CartItem[]) || [];
      setItems(its);
      setPrice(typeof cart.total_value === "number" ? Number(cart.total_value.toFixed(2)) : 0);
      setDuration(typeof cart.duration === "number" ? cart.duration : 0);
    } catch (e) {
      console.error("Failed to mutate cart", e);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartItems: items,
        cartPrice: price,
        cartDuration: duration,
        addCartItem: (item) => void mutate({ action: "add", item }),
        increaseCartItem: (id) => void mutate({ action: "inc", id }),
        decreaseCartItem: (id) => void mutate({ action: "dec", id }),
        removeCartItem: (id) => void mutate({ action: "remove", id }),
        clearCart: () => void mutate({ action: "clear" }),
        refresh: () => void refresh(),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
