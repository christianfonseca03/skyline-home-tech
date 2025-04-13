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
  duration: number;
};

const CART_STORAGE_KEY = "@skyline_cart_items";

type CartContextType = {
  cartItems: CartItem[];
  cartPrice: number;
  cartDuration: number;
  addCartItem: (newItem: Omit<CartItem, "quantity">) => void;
  increaseCartItem: (id: number) => void;
  decreaseCartItem: (id: number) => void;
  removeCartItem: (id: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartPrice, setCartPrice] = useState(0);
  const [cartDuration, setCartDuration] = useState(0);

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

  useEffect(() => {
    const calculateTotalDuration = () => {
      if (!cartItems || cartItems.length === 0) {
        setCartDuration(0);
        return;
      }

      const total = cartItems.reduce((sum, item) => {
        const duration = item.duration ? Math.ceil(item.duration) : 0;
        const itemTotalDuration = duration * item.quantity;
        return sum + itemTotalDuration;
      }, 0);

      console.log("Calculated cart duration:", total);
      setCartDuration(total);
    };

    calculateTotalDuration();
  }, [cartItems]);

  const addCartItem = (newItem: Omit<CartItem, "quantity">) => {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.id === newItem.id);
      if (existingItem) {
        return items.map((item) =>
          item.id === newItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...items, { ...newItem, quantity: 1 }];
    });
  };

  const increaseCartItem = (id: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseCartItem = (id: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    setCartPrice(0);
    setCartDuration(0);
    window.localStorage.removeItem(CART_STORAGE_KEY);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartPrice,
        addCartItem,
        increaseCartItem,
        decreaseCartItem,
        removeCartItem,
        cartDuration,
        clearCart
      }}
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
