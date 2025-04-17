"use client";

import Image from "next/image";
import Header from "../components/Header";
import memberTable from "../../../public/memberTable.svg";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import Footer from "../components/Footer";
import { useState } from "react";

export default function Membership() {
  const { databaseUser, isLoading, error } = useDatabaseUser();
  const [message, setMessage] = useState(false);
  const handleMessageTrue = () => setMessage(true);
  const handlePayment = async (id: string) => {
    try {
      const response = await fetch(`api/membershipPayment/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });
      const body = await response.json();
      window.open(body.url, "_self");
    } catch (error) {}
  };
  if (isLoading)
    return (
      <div className="bg-bgBlue-300 text-white flex flex-col justify-center items-center pt-16 bg-gradient-to-b from-[#1D232A] to-[#2D3A48] h-screen">
        Loading...
      </div>
    );
  if (error) return <div>Error: {error.message}</div>;

  return (
    <>
      <Header />
      <main className="bg-bgBlue-300 text-white flex flex-col justify-center items-center pt-28 bg-gradient-to-b from-[#1D232A] to-[#2D3A48]">
        <h1 className="text-accent lg:text-5xl text-3xl bg-[#2D3A48] w-full text-center py-4 font-semibold">
          Membership
        </h1>
        <p className="text-center w-3/4 lg:py-8 pt-8">
          At Home Tech Support, Everywhere You Need It. Your gadgets come from
          all corners, but when it comes to service, we are your one-stop
          solution. Local expertise. Never Outsourced, Always Reliable.
        </p>
        <div className="relative h-96 lg:h-screen min-w-[400px] lg:w-full">
          <Image src={memberTable} fill alt="membership table" />
        </div>
        <h3 className="text-3xl lg:pt-8 pt-0">
          Only $199.<span className="text-lg">99</span> per year
        </h3>
        <p className="text-xl pt-2 text-center lg:text-start">
          Save up to 60% on your next service and get unlimited support!
        </p>
        {databaseUser ? (
          <>
            {databaseUser?.member ? (
              <div
                role="button"
                className="btn btn-accent btn-outline mt-8 mb-10 rounded-full h-16 w-56 text-base"
              >
                Already a member!
              </div>
            ) : (
              <div
                role="button"
                className="btn btn-accent btn-outline mt-8 mb-10 rounded-full h-16 w-56 text-base"
                onClick={() => {
                  handlePayment(databaseUser.clerk_user_id);
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Become a member
              </div>
            )}
          </>
        ) : (
          <>
            <div
              role="button"
              className="btn btn-accent btn-outline mt-8 mb-10 rounded-full h-16 w-56 text-base"
              onClick={handleMessageTrue}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              Become a member
            </div>
            {message ? (
              <p className="text-red-500 text-lg mb-8">Please login first!</p>
            ) : (
              <></>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
