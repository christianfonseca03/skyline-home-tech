"use client";
import Link from "next/link";
import Header from "../components/Header";
import { useCart } from "../components/utils/useCart";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import { useState } from "react";
import { X, Plus, Minus } from "lucide-react";

export default function CheckoutPage() {
  const { 
    cartItems, 
    cartPrice, 
    cartDuration, 
    removeCartItem,
    increaseCartItem,
    decreaseCartItem 
  } = useCart();
  const { databaseUser } = useDatabaseUser();
  const [terms, setTerms] = useState(false);
  const [message, setMessage] = useState(false);
  
  const handleSetTerms = () => {
    setTerms(!terms);
  };

  const handleMessageTrue = () => setMessage(true);

  const handleScheduling = async (id: number) => {
    try {
      const response = await fetch(`/api/scheduleAppointment/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cartItems, cartPrice, cartDuration, id }),
      });
      const body = await response.json();
      window.open(body.url, "_self");
    } catch (error) {
      console.error("Erro ao agendar:", error);
    }
  };

  return (
    <>
      <Header />
      <main className="pt-28 bg-bgBlue-200 min-h-screen text-white flex flex-col items-center">
        <div className="bg-bgBlue-300 h-min md:w-3/4 w-full xl:px-80 md:px-20 lg:px-36 shadow-xl">
          <h1 className="text-center text-4xl font-medium pb-8 pt-8">
            MY CART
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
                {!terms && (
                  <div className="flex md:flex-row flex-col justify-start items-start">
                    <button
                      className="col-span-1"
                      onClick={() => {
                        increaseCartItem(item.id);
                      }}
                      disabled={terms}
                    >
                      <Plus className="text-white" />
                    </button>
                    <button
                      className="col-span-1 py-2 md:py-0 px-0 md:px-4"
                      onClick={() => {
                        decreaseCartItem(item.id);
                      }}
                      disabled={terms}
                    >
                      <Minus className="text-white" />
                    </button>
                    <button
                      className="col-span-1"
                      onClick={() => {
                        removeCartItem(item.id);
                      }}
                      disabled={terms}
                    >
                      <X className="text-red-500" />
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <h2 className="pt-4 text-xl text-center">Total: ${cartPrice}</h2>
          <div className="flex justify-center">
            {databaseUser ? (
              <div className="flex flex-col justify-center mt-8 px-8 md:px-0">
                {cartItems.length > 0 && (
                  <>
                    <span className="text-red-500 text-center">Warning:</span>
                    <span className="text-center">
                      You will be redirected to the scheduling page. Please do not
                      close your window. <br />
                      The payment will be done at your appointment.
                    </span>
                    <div className="form-control">
                      <label className="cursor-pointer label pt-4">
                        <span className="label-text text-white">
                          I agree with the{" "}
                          <Link href={"/TermsandServices.pdf"} target="_blank">
                            <span className="hover:text-accent">
                              terms and conditions
                            </span>
                          </Link>
                        </span>
                        <input
                          type="checkbox"
                          className="checkbox checkbox-accent"
                          checked={terms}
                          onChange={handleSetTerms}
                        />
                      </label>
                    </div>
                    {terms ? (
                      <button
                        role="button"
                        className="btn btn-outline btn-accent mt-8 mb-8 rounded-full lg:text-lg text-base"
                        onClick={() => handleScheduling(databaseUser.id)}
                      >
                        Schedule
                      </button>
                    ) : (
                      <button
                        role="button"
                        className="btn btn-outline btn-accent mt-8 mb-8 rounded-full lg:text-lg text-base"
                        disabled={cartItems.length === 0}
                      >
                        {cartItems.length === 0 ? "Add items to checkout" : "Check terms"}
                      </button>
                    )}
                  </>
                )}
                {cartItems.length === 0 && (
                  <div className="text-center mb-8">
                    <p className="text-gray-300 mb-4">Your cart is empty.</p>
                    <Link href="/">
                      <button className="btn btn-outline btn-accent rounded-full lg:text-lg text-base">
                        Explore Products
                      </button>
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center mt-8 mb-8">
                <button
                  role="button"
                  className="btn btn-outline btn-accent rounded-full lg:text-lg text-base"
                  onClick={handleMessageTrue}
                >
                  {message ? <Link href={"/login"}>Sign Up</Link> : "Checkout"}
                </button>
                {message && (
                  <p className="text-red-400 mt-2">Você precisa fazer login para continuar</p>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
