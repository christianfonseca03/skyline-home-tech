"use client";
import Header from "../components/Header";
import { useCart } from "../components/utils/useCart";
import { X } from "lucide-react";
import { Plus } from "lucide-react";
import { Minus } from "lucide-react";
import Link from "next/link";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import { useState } from "react";

export default function MyCart() {
  const {
    cartItems,
    removeCartItem,
    increaseCartItem,
    decreaseCartItem,
    cartPrice,
  } = useCart();
  const { databaseUser } = useDatabaseUser();
  const [message, setMessage] = useState(false);
  const handleMessageTrue = () => setMessage(true);
  console.log(cartItems);
  console.log(databaseUser, "user");
  return (
    <>
      <Header />
      <main className="pt-14 bg-bgBlue-200  min-h-screen text-white flex flex-col items-center">
        <div className="bg-bgBlue-300 h-min md:w-3/4 w-full xl:px-80 md:px-20 lg:px-36 shadow-xl">
          <h1 className="text-center text-4xl font-medium pb-8 pt-8">
            My cart
          </h1>
          <ul className="flex flex-col justify-center">
            {cartItems.map((item) => (
              <li
                className="grid grid-cols-5 md:gap-8 pb-2 py-4 md:py2 pl-8 md:pl-0"
                key={item.id}
              >
                <p className="col-span-2">{item.name}</p>
                <p className="col-span-1">${item.price}</p>
                <p className="col-span-1">{item.quantity}x</p>
                <div className="flex md:flex-row flex-col justify-start items-start">
                  <button
                    className="col-span-1"
                    onClick={() => {
                      increaseCartItem(item.id);
                    }}
                  >
                    <Plus className="text-white" />
                  </button>
                  <button
                    className="col-span-1 py-2 md:py-0 px-0 md:px-4"
                    onClick={() => {
                      decreaseCartItem(item.id);
                    }}
                  >
                    <Minus className="text-white" />
                  </button>
                  <button
                    className="col-span-1"
                    onClick={() => {
                      removeCartItem(item.id);
                    }}
                  >
                    <X className="text-red-500" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <h2 className="pt-4 text-xl text-center">Total: ${cartPrice}</h2>
          <div className="flex justify-center">
            {databaseUser ? (
              <button
                role="button"
                className="btn btn-outline btn-accent mt-8 mb-8 rounded-full lg:text-lg text-base"
              >
                {" "}
                {cartItems.length >= 1 ? (
                  <Link href={"/cartCheckout"}>Checkout</Link>
                ) : (
                  "Add items to checkout"
                )}
              </button>
            ) : (
              <>
                <button
                  role="button"
                  className="btn btn-outline btn-accent mt-8 mb-8 rounded-full lg:text-lg text-base"
                  onClick={handleMessageTrue}
                >
                  {message ? "Please login first" : "Checkout"}
                </button>
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
