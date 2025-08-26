"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useToast } from "./useToast";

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
  cleanupDuplicateCarts: () => Promise<void>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [price, setPrice] = useState(0);
  const [duration, setDuration] = useState(0);

  async function refresh() {
    try {
      const res = await fetch("/api/cart", {
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
        },
      });
      if (!res.ok) {
        console.error("Failed to load cart:", res.status, res.statusText);
        return;
      }
      const cart = await res.json();
      const its = (cart.items as CartItem[]) || [];
      setItems(its);
      setPrice(
        typeof cart.total_value === "number"
          ? Number(cart.total_value.toFixed(2))
          : 0
      );
      setDuration(typeof cart.duration === "number" ? cart.duration : 0);
    } catch (e) {
      console.error("Failed to load cart", e);
    }
  }

  async function cleanupDuplicateCarts() {
    try {
      const res = await fetch("/api/cart/cleanup", {
        method: "POST",
        headers: { "content-type": "application/json" },
      });
      if (!res.ok) {
        console.error(
          "Failed to cleanup duplicate carts:",
          res.status,
          res.statusText
        );
        return;
      }
      const result = await res.json();
      console.log("Cleanup result:", result);
      // Recarrega o carrinho após a limpeza
      await refresh();
    } catch (e) {
      console.error("Failed to cleanup duplicate carts", e);
    }
  }

  async function mutate(body: any) {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        console.error("Cart mutation failed:", res.status, res.statusText);
        return;
      }
      const cart = await res.json();
      const its = (cart.items as CartItem[]) || [];
      setItems(its);
      setPrice(
        typeof cart.total_value === "number"
          ? Number(cart.total_value.toFixed(2))
          : 0
      );
      setDuration(typeof cart.duration === "number" ? cart.duration : 0);
    } catch (e) {
      console.error("Failed to mutate cart", e);
    }
  }

  useEffect(() => {
    const initializeCart = async () => {
      // Primeiro limpa carrinhos duplicados
      await cleanupDuplicateCarts();
      // Depois recarrega o carrinho
      await refresh();
    };
    void initializeCart();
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
        cleanupDuplicateCarts: () => cleanupDuplicateCarts(),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  const { showToast } = useToast();
  
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  
  // Wrapper functions that include toast notifications
  const addCartItem = async (newItem: Omit<CartItem, "quantity">) => {
    await ctx.addCartItem(newItem);
    showToast(`${newItem.name} added to cart!`, "success", 3000);
  };

  const increaseCartItem = async (id: number) => {
    const item = ctx.cartItems.find(item => item.id === id);
    await ctx.increaseCartItem(id);
    if (item) {
      showToast(`${item.name} quantity increased!`, "success", 2000);
    }
  };

  const decreaseCartItem = async (id: number) => {
    const item = ctx.cartItems.find(item => item.id === id);
    await ctx.decreaseCartItem(id);
    if (item) {
      showToast(`${item.name} quantity decreased!`, "info", 2000);
    }
  };

  const removeCartItem = async (id: number) => {
    const item = ctx.cartItems.find(item => item.id === id);
    await ctx.removeCartItem(id);
    if (item) {
      showToast(`${item.name} removed from cart!`, "error", 3000);
    }
  };

  const clearCart = async () => {
    await ctx.clearCart();
    showToast("Cart cleared!", "info", 3000);
  };

  return {
    ...ctx,
    addCartItem,
    increaseCartItem,
    decreaseCartItem,
    removeCartItem,
    clearCart,
  };
}
