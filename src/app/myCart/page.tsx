"use client";
import Header from "../components/Header";
import { useCart } from "../components/utils/useCart";
import { X } from "lucide-react";

export default function MyCart() {
  const { cartItems, removeCartItem, cartPrice } = useCart();
  return (
    <>
      <Header />
      <main className="pt-14 bg-bgBlue-200 h-screen text-white flex flex-col items-center">
        <div className="bg-bgBlue-300 h-3/4 md:w-3/4 xl:px-80 md:px-20 lg:px-36 shadow-xl">
          <h1 className="text-center text-4xl font-medium pb-8 pt-8">
            My cart
          </h1>
          <ul className="flex flex-col justify-center">
            {cartItems.map((item) => (
              <li
                className="grid grid-cols-5 gap-8 pb-2 pl-8 md:pl-0"
                key={item.id}
              >
                <p className="col-span-3">{item.name}</p>
                <p className="col-span-">${item.price}</p>
                <button
                  className="col-span-1"
                  onClick={() => {
                    removeCartItem(item.id);
                  }}
                >
                  <X className="text-red-500" />
                </button>
              </li>
            ))}
          </ul>
          <h2 className="pt-4 text-xl text-center">Total: ${cartPrice}</h2>
          <div className="flex justify-center">
            <button
              role="button"
              className="btn btn-outline btn-accent mt-8 rounded-full lg:text-lg text-base"
            >
              Checkout
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
