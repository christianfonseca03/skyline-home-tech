"use client";

import Image from "next/image";
import Header from "../components/Header";
import memberTable from "../../../public/memberTable.svg";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { Phone } from "lucide-react";
import Utah from "../../../public/utah.png";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";

export default function Membership() {
  const { databaseUser, isLoading, error } = useDatabaseUser();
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
      <main className="bg-bgBlue-300 text-white flex flex-col justify-center items-center pt-16 bg-gradient-to-b from-[#1D232A] to-[#2D3A48]">
        <h1 className="text-accent lg:text-5xl text-3xl bg-[#2D3A48] w-full text-center py-4 font-semibold">
          Membership
        </h1>
        <p className="text-center w-3/4 lg:py-8 pt-8">
          At Home Tech Support, Everywhere You Need It. Your gadgets come from
          all corners, but when it comes to service, we are your one-stop
          solution. Local expertise. Never Outsourced, Always Reliable.
        </p>
        <div className="relative h-96 lg:h-screen min-w-[400px] lg:w-[1450px]">
          <Image src={memberTable} fill alt="membership table" />
        </div>
        <h3 className="text-3xl lg:pt-8 pt-0">
          Only $199.<span className="text-lg">99</span> per year
        </h3>
        <p className="text-xl pt-2 text-center lg:text-start">
          Save up to 60% on your next service and get unlimited support!
        </p>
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
      </main>
      <footer className="w-full pb-2 pt-12 bg-bgBlue-300 flex flex-col items-center justify-center">
        <div className="text-[#D9D9D9] flex justify-center items-center gap-6 pb-8">
          <FaTiktok size={24} />
          <FaInstagram size={24} />
          <FaFacebook size={24} />
        </div>
        <div className="text-[#D9D9D9] flex justify-center flex-col lg:flex-row items-center gap-4 pb-8">
          <div className="flex justify-center items-center">
            <MdOutlineEmail size={24} />
            <span className="ml-2">contact@skylinehometechnologies.com</span>
          </div>
          <div className="flex justify-center items-center">
            <Phone />
            <span className="ml-2">8012144083</span>
          </div>
        </div>
        <div className="text-[#D9D9D9] flex gap-4 pb-4">
          <Image src={Utah} height={30} width={34} alt="Utah flag" />
          <span>Salt Lake Valley, Utah, USA</span>
        </div>
      </footer>
    </>
  );
}
