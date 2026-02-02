"use client";

import Header from "../components/Header";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import { useState } from "react";
import AddressSection from "../components/AddressSection";
import MemberStatus from "../components/MemberStatus";
import PhoneSection from "../components/PhoneSection";
import OrdersSection from "../components/OrdersSection";

export default function MyAccount() {
  const { databaseUser, isLoading, error } = useDatabaseUser();
  const [message, setMessage] = useState("");
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showSuccessPhoneAlert, setShowSuccessPhoneAlert] = useState(false);

  const handleUpdateAddress = async (address: string) => {
    try {
      const response = await fetch(
        `/api/updateAddress/${databaseUser?.clerk_user_id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ address }),
        }
      );

      if (response.ok) {
        setShowSuccessAlert(true);
        setTimeout(() => setShowSuccessAlert(false), 3500);
        window.location.reload();
      } else {
        const errorData = await response.json();
        setMessage(errorData.error || "Erro ao atualizar usuário");
      }
    } catch (error) {
      setMessage("Erro ao atualizar usuário");
    }
  };

  const handleUpdatePhone = async (cellphone: string) => {
    try {
      const response = await fetch(
        `/api/updatePhoneNumber/${databaseUser?.clerk_user_id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ cellphone }),
        }
      );

      if (response.ok) {
        setShowSuccessPhoneAlert(true);
        setTimeout(() => setShowSuccessPhoneAlert(false), 3500);
      } else {
        const errorData = await response.json();
        setMessage(errorData.error || "Erro ao atualizar usuário");
      }
    } catch (error) {
      setMessage("Erro ao atualizar usuário");
    }
  };

  if (isLoading)
    return (
      <>
        <Header />
        <main className="relative pt-14 bg-homePageGray-100 h-screen text-white flex flex-col items-center">
          <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-info mt-20"></div>
          <h1 className="mt-4">Loading Informations...</h1>
        </main>
      </>
    );
  if (error) return (
    <>
      <Header />
      <main className="relative pt-14 bg-homePageGray-100 h-screen text-white flex flex-col items-center">
        <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />
        <div className="bg-red-500/20 border border-red-500 text-red-100 p-6 rounded-2xl max-w-md mt-20">
           <h2 className="text-xl font-semibold mb-2">Error loading data</h2>
           <p>{error.message}</p>
         </div>
      </main>
    </>
  );

  return (
    <>
      <Header />
      <main className="relative pt-14 bg-homePageGray-100 min-h-screen text-white flex flex-col items-center w-full">
        <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />
        {showSuccessAlert && (
          <div
            role="alert"
            className="alert fixed top-0 left-0 right-0 mx-auto max-w-screen-md mt-4 bg-secondary/30 border border-secondary/30 text-white z-50 shadow-lg animate-fadeIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 shrink-0 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Address updated successfully!</span>
          </div>
        )}
        {showSuccessPhoneAlert && (
          <div
            role="alert"
            className="alert fixed top-0 left-0 right-0 mx-auto max-w-screen-md mt-4 bg-secondary/30 border border-secondary/30 text-white z-50 shadow-lg animate-fadeIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 shrink-0 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Phone number updated successfully!</span>
          </div>
        )}
        {databaseUser ? (
          <div className="bg-secondary/30 border border-secondary/30 min-h-[75vh] w-full max-w-[1800px] px-8 shadow-xl flex flex-col items-center rounded-2xl mt-4 animate-fadeIn pb-10">
            <h1 className="text-center pt-10 text-2xl font-bold mb-8">
               {databaseUser?.name}&apos;s Account
             </h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full max-w-[1600px]">
              {/* Coluna da esquerda */}
              <div className="flex flex-col space-y-8">
                {/* Componente de endereço */}
                <AddressSection 
                  databaseUser={databaseUser}
                  updateAddress={handleUpdateAddress}
                  addressSuccess={showSuccessAlert}
                />
                
                {/* Componente de telefone */}
                <PhoneSection 
                  databaseUser={{
                    phone: databaseUser?.cellphone
                  }}
                  updatePhone={handleUpdatePhone}
                  phoneSuccess={showSuccessPhoneAlert}
                />
                
                {/* Componente de status de membro */}
                <MemberStatus 
                  isMember={databaseUser?.member || false} 
                />
              </div>
              
              {/* Coluna da direita */}
              <div className="flex flex-col space-y-8">
                {/* Componente de pedidos */}
                <OrdersSection />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-info mt-20"></div>
            <h1 className="mt-4">Loading information...</h1>
          </>
        )}
      </main>
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </>
  );
}
