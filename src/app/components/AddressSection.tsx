"use client";

import { useState, useEffect } from "react";

interface AddressSectionProps {
  databaseUser: any;
  updateAddress: (address: string) => Promise<void>;
  addressSuccess: boolean;
}

export default function AddressSection({ databaseUser, updateAddress, addressSuccess }: AddressSectionProps) {
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  
  // Extrair informações do endereço único, se existir
  useEffect(() => {
    if (databaseUser?.address) {
      try {
        // Tentativa de extrair partes do endereço
        const addressParts = databaseUser.address.split(',');
        if (addressParts.length >= 2) {
          setStreet(addressParts[0].trim());
          
          // Extrair cidade, estado e CEP da segunda parte
          const locationParts = addressParts[1].trim().split(' ');
          if (locationParts.length >= 3) {
            // Assumindo formato "Cidade Estado CEP"
            setCity(locationParts.slice(0, -2).join(' ').trim());
            setState(locationParts[locationParts.length - 2].trim());
            setZipCode(locationParts[locationParts.length - 1].trim());
          }
        }
      } catch (error) {
        console.error("Erro ao processar endereço:", error);
      }
    }
  }, [databaseUser?.address]);

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formattedAddress = `${street}, ${city} ${state} ${zipCode}`;
    await updateAddress(formattedAddress);
  };

  return (
    <div className="bg-bgBlue-300 p-6 rounded-lg shadow-md w-full animate-fadeIn">
      <h2 className="text-xl font-bold mb-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Address Information
      </h2>
      
      <form onSubmit={handleAddressSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {databaseUser?.address ? (
          <div className="col-span-1 md:col-span-2 bg-buttonBlue-100 p-4 rounded-md mb-2 text-white">
            <p className="font-medium">Current Address: {databaseUser.address}</p>
          </div>
        ) : (
          <div className="col-span-1 md:col-span-2 text-center text-gray-400 text-sm p-4 bg-buttonBlue-100 bg-opacity-30 rounded-md mb-2">
            No address registered
          </div>
        )}
        
        <input
          type="text"
          placeholder="Street"
          className="input input-bordered w-full focus:border-accent bg-buttonBlue-100 bg-opacity-50"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="City"
          className="input input-bordered w-full focus:border-accent bg-buttonBlue-100 bg-opacity-50"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="State"
          className="input input-bordered w-full focus:border-accent bg-buttonBlue-100 bg-opacity-50"
          value={state}
          onChange={(e) => setState(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Zip Code"
          className="input input-bordered w-full focus:border-accent bg-buttonBlue-100 bg-opacity-50"
          value={zipCode}
          onChange={(e) => setZipCode(e.target.value)}
          required
        />
        
        <button
          className="btn btn-accent col-span-1 md:col-span-2 mt-4"
          type="submit"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Update Address
        </button>
      </form>
      
      {addressSuccess && (
        <div className="flex items-center mt-4 text-green-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>Address updated successfully!</span>
        </div>
      )}
    </div>
  );
}