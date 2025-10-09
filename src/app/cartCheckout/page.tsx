"use client";
import Link from "next/link";
import Header from "../components/Header";
import { useCart } from "../components/utils/useCart";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import { useState } from "react";
import { X, Plus, Minus, ShoppingCart, Calendar, AlertTriangle, Check } from "lucide-react";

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
      console.error("Error scheduling appointment:", error);
    }
  };

  return (
    <>
      <Header />
      <main className="pt-28 bg-bgBlue-300 min-h-screen text-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="bg-bgBlue-200 rounded-xl shadow-2xl p-6 md:p-8 border border-bgBlue-100">
            <div className="flex items-center justify-center gap-3 mb-8">
              <ShoppingCart className="w-8 h-8 text-accent" />
              <h1 className="text-3xl md:text-4xl font-bold text-center">
                My Cart
              </h1>
            </div>
            
            {cartItems.length > 0 ? (
              <div className="space-y-6">
                <div className="bg-bgBlue-300 rounded-lg p-4 border border-bgBlue-100">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col md:flex-row items-start md:items-center justify-between py-4 border-b border-bgBlue-100 last:border-0 gap-4"
                    >
                      <div className="flex-1">
                        <h3 className="text-lg font-medium">{item.name}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-accent font-semibold">${item.price}</span>
                          <span className="bg-buttonBlue-100 px-2 py-1 rounded-md text-sm">
                            Qty: {item.quantity}
                          </span>
                        </div>
                      </div>
                      
                      {!terms && (
                        <div className="flex items-center gap-2">
                          <button
                            className="p-2 rounded-full hover:bg-bgBlue-500 transition-colors"
                            onClick={() => increaseCartItem(item.id)}
                            disabled={terms}
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-5 h-5 text-accent" />
                          </button>
                          <button
                            className="p-2 rounded-full hover:bg-bgBlue-500 transition-colors"
                            onClick={() => decreaseCartItem(item.id)}
                            disabled={terms}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-5 h-5 text-accent" />
                          </button>
                          <button
                            className="p-2 rounded-full hover:bg-bgBlue-500 transition-colors"
                            onClick={() => removeCartItem(item.id)}
                            disabled={terms}
                            aria-label="Remove item"
                          >
                            <X className="w-5 h-5 text-red-400" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-center bg-bgBlue-300 rounded-lg p-4 border border-bgBlue-100">
                  <span className="text-lg">Total</span>
                  <span className="text-2xl font-bold text-accent">${cartPrice}</span>
                </div>
                
                {databaseUser ? (
                  <div className="space-y-6">
                    <div className="bg-bgBlue-300 rounded-lg p-4 border border-bgBlue-100">
                      <div className="flex items-start gap-3 mb-3">
                        <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="font-medium text-yellow-400">Important</p>
                          <p className="text-gray-300">
                            You will be redirected to the scheduling page. Please do not
                            close your window. The payment will be done at your appointment.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 mt-4 bg-bgBlue-200 p-3 rounded-lg">
                        <input
                          type="checkbox"
                          id="terms"
                          className="checkbox checkbox-accent"
                          checked={terms}
                          onChange={handleSetTerms}
                        />
                        <label htmlFor="terms" className="cursor-pointer text-gray-200">
                          I agree with the{" "}
                          <Link href={"/TermsandServices.pdf"} target="_blank" className="text-newBlue-300 underline hover:text-accent/80 transition-colors">
                            terms and conditions
                          </Link>
                        </label>
                      </div>
                    </div>
                    
                    {terms ? (
                      <button
                        className="w-full bg-buttonBlue-100 hover:bg-accent/90 text-gray-100 font-medium py-3 px-6 rounded-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                        onClick={() => handleScheduling(databaseUser.id)}
                      >
                        <Calendar className="w-5 h-5" />
                        Schedule Appointment
                      </button>
                    ) : (
                      <button
                        className="w-full bg-bgBlue-300  text-gray-300 font-medium py-3 px-6 rounded-lg flex items-center justify-center gap-2"
                        disabled
                      >
                        <Check className="w-5 h-5" />
                        {cartItems.length === 0 ? "Add items to checkout" : "Accept terms to continue"}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4 text-center">
                    <button
                      className="w-full bg-accent hover:bg-accent/90 text-gray-100 font-medium py-3 px-6 rounded-lg transition-all transform hover:scale-[1.02]"
                      onClick={handleMessageTrue}
                    >
                      {message ? "Sign Up" : "Checkout"}
                    </button>
                    
                    {message && (
                      <div className="flex items-center justify-center gap-2 text-red-400">
                        <AlertTriangle className="w-5 h-5" />
                        <p>You must log in to continue</p>
                      </div>
                    )}
                    
                    {message && (
                      <Link href="/login" className="inline-block mt-2 text-accent hover:underline">
                        Login Page
                      </Link>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 space-y-6">
                <div className="flex flex-col items-center gap-4">
                  <ShoppingCart className="w-16 h-16 text-bgBlue-300" />
                  <h2 className="text-2xl font-medium text-gray-300">Your cart is empty</h2>
                  <p className="text-gray-400 max-w-md">
                    Looks like you haven&apos;t added any services to your cart yet.
                  </p>
                </div>
                
                <Link href="/">
                  <button className="bg-accent hover:bg-accent/90 text-gray-100 font-medium py-3 px-6 rounded-lg transition-all transform hover:scale-[1.02] mt-4">
                    Explore Services
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
