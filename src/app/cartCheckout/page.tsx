"use client";
import Link from "next/link";
import Header from "../components/Header";
import { useCart } from "../components/utils/useCart";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import { useState } from "react";

export default function CheckoutPage() {
  const { cartItems, cartPrice, cartDuration } = useCart();
  const { databaseUser } = useDatabaseUser();
  const [terms, setTerms] = useState(false);
  const handleSetTerms = () => {
    setTerms(!terms);
  };

  // const handlePayment = async (id: number) => {
  //   try {
  //     const response = await fetch(`api/cartPayment/${id}`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ cartItems, cartPrice, cartDuration }),
  //     });
  //     const body = await response.json();
  //     window.open(body.url, "_self");
  //   } catch (error) {}
  // };

  const handleScheduling = async (id: number) => {
    try {
      const response = await fetch(`api/scheduleAppointment/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cartItems, cartPrice, cartDuration, id }),
      });
      const body = await response.json();
      window.open(body.url, "_self");
    } catch (error) {}
  };

  return (
    <>
      <Header />
      <main className="pt-14 bg-bgBlue-200  min-h-screen text-white flex flex-col items-center">
        <div className="bg-bgBlue-300 h-min md:w-3/4 w-full xl:px-80 md:px-20 lg:px-36 shadow-xl">
          <h1 className="text-center text-4xl font-medium pb-8 pt-8">
            MY ORDER
          </h1>
          <ul className="flex flex-col justify-center">
            {cartItems.map((item) => (
              <li
                className="grid grid-cols-4 md:gap-8 pb-2 py-4 md:py2 pl-8 md:pl-0"
                key={item.id}
              >
                <p className="col-span-2">{item.name}</p>
                <p className="col-span-1">${item.price}</p>
                <p className="col-span-1">{item.quantity}x</p>
              </li>
            ))}
          </ul>
          <h2 className="pt-4 text-xl text-center">Total: ${cartPrice}</h2>
          <div className="flex justify-center">
            {databaseUser && cartPrice > 0 ? (
              <div className="flex flex-col justify-center mt-8 px-8 md:px-0">
                <span className="text-red-500 text-center">Warning:</span>
                <span>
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
                      onClick={handleSetTerms}
                    />
                  </label>
                </div>
                {terms ? (
                  <button
                    role="button"
                    className="btn btn-outline btn-accent mt-8 mb-8 rounded-full lg:text-lg text-base"
                    onClick={() => handleScheduling(databaseUser.id)}
                  >
                    <Link
                      href={"https://www.skylinehometech.com/appointment"}
                      className="w-full"
                    >
                      Schedule
                    </Link>
                  </button>
                ) : (
                  <button
                    role="button"
                    className="btn btn-outline btn-accent mt-8 mb-8 rounded-full lg:text-lg text-base"
                  >
                    Check terms
                  </button>
                )}
              </div>
            ) : (
              <></>
            )}
            {databaseUser && cartPrice === 0 && cartItems.length > 0 ? (
              <div className="flex flex-col justify-center mt-8 px-8 md:px-0">
                <div className="form-control">
                  <label className="cursor-pointer label pt-4">
                    <span className="label-text text-white">
                      I agree with the{" "}
                      <Link href={"/TermsandServices.pdf"} target="_blank">
                        <span className="hover:text-accent pr-8">
                          terms and conditions
                        </span>
                      </Link>
                    </span>
                    <input
                      type="checkbox"
                      className="checkbox checkbox-accent"
                      onClick={handleSetTerms}
                    />
                  </label>
                </div>
                {terms ? (
                  <Link href={"https://www.skylinehometech.com/appointment"}>
                    {" "}
                    <button
                      role="button"
                      className="btn btn-outline btn-accent mt-8 mb-8 rounded-full lg:text-lg text-base w-full"
                    >
                      Schedule{" "}
                    </button>
                  </Link>
                ) : (
                  <button
                    role="button"
                    className="btn btn-outline btn-accent mt-8 mb-8 rounded-full lg:text-lg text-base"
                  >
                    Check terms
                  </button>
                )}
              </div>
            ) : (
              <></>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
