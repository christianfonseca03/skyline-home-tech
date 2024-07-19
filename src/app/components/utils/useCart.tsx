"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type CartItem = {
  id: number;
  name: string;
  price: number | string;
  quantity: number;
};

const CART_STORAGE_KEY = "@skyline_cart_items";

type CartContextType = {
  cartItems: CartItem[];
  cartPrice: number;
  addCartItem: (newItem: Omit<CartItem, "quantity">) => void;
  removeCartItem: (id: number) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartPrice, setCartPrice] = useState(0);

  useEffect(() => {
    const localStorageItems = window.localStorage.getItem(CART_STORAGE_KEY);
    if (localStorageItems) {
      setCartItems(JSON.parse(localStorageItems) as CartItem[]);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const calculateCartPrice = () => {
      const totalPrice = cartItems.reduce((total, item) => {
        const itemPrice =
          typeof item.price === "string" ? parseFloat(item.price) : item.price;
        return total + itemPrice * item.quantity;
      }, 0);
      setCartPrice(parseFloat(totalPrice.toFixed(2)));
    };

    calculateCartPrice();
  }, [cartItems]);

  const addCartItem = (newItem: Omit<CartItem, "quantity">) => {
    setCartItems((items) => {
      if (items.find((item) => item.id === newItem.id)) {
        return items;
      }

      return [...items, { ...newItem, quantity: 1 }];
    });
  };

  const removeCartItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider
      value={{ cartItems, cartPrice, addCartItem, removeCartItem }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
