"use client";

import { useState } from "react";

interface PhoneSectionProps {
  databaseUser: any;
  updatePhone: (phone: string) => Promise<void>;
  phoneSuccess: boolean;
}

export default function PhoneSection({ databaseUser, updatePhone, phoneSuccess }: PhoneSectionProps) {
  const [phone, setPhone] = useState(databaseUser?.phone || "");
 
  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePhone(phone);
  };

  return (
    <div className="bg-secondary/30 p-6 rounded-2xl shadow-md w-full animate-fadeIn border border-secondary/30 text-white">
      <h2 className="text-xl font-bold mb-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        Phone Information
      </h2>
      
      {databaseUser?.phone && (
        <div className="bg-secondary/30 border border-secondary/30 p-4 rounded-2xl mb-4 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span className="font-medium">Current phone number: {databaseUser.phone}</span>
        </div>
      )}
      
      <form onSubmit={handlePhoneSubmit} className="flex flex-col md:flex-row items-center">
        <div className="relative w-full flex-grow mr-0 md:mr-2 mb-4 md:mb-0">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <input
            type="text"
            className="pl-10 input input-bordered w-full bg-secondary/30 border-secondary/30 focus:border-info text-white placeholder-gray-400"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <button
          className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-info text-white px-6 py-2.5 rounded-lg shadow hover:brightness-110 hover:saturate-125"
          type="submit"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Update Phone
        </button>
      </form>
      
      {phoneSuccess && (
        <div className="flex items-center mt-4 text-green-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>Phone number updated successfully!</span>
        </div>
      )}
    </div>
  );
}
