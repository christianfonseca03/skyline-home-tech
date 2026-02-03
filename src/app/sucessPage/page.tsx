"use client";

import Header from "../components/Header";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "../components/utils/useCart";

export default function SuccessPage() {
  const { clearCart, refresh } = useCart();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const scheduled = (() => {
      try {
        return sessionStorage.getItem("appointment_scheduled") === "1";
      } catch {
        return false;
      }
    })();

    if (!scheduled) {
      window.location.href = "/";
      return;
    }

    (async () => {
      try {
        const res = await fetch("/api/orders/finalize", {
          method: "POST",
          headers: { "content-type": "application/json" },
        });
        if (!res.ok) {
          throw new Error("Failed to finalize order");
        }
      } catch (e) {
        // Em caso de falha, volta para a página de agendamento
        window.location.href = "/appointment";
        return;
      }

      try {
        await clearCart();
        await refresh();
        sessionStorage.removeItem("appointment_scheduled");
      } catch {}
      setReady(true);
    })();
  }, [clearCart, refresh]);

  if (!ready) {
    return (
      <>
        <Header />
        <main className="bg-homePageGray-100 text-white min-h-screen flex items-center justify-center">
          <div className="text-center">Processing your appointment...</div>
        </main>
      </>
    );
  }
  return (
    <>
      <Header />
      <main className="bg-homePageGray-100 text-white min-h-screen flex flex-col items-center justify-center px-4">
        <div className="bg-secondary/30 border border-secondary/30 rounded-2xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center text-center animate-fadeIn">
          <div className="mb-6 text-info">
            <CheckCircle size={80} className="animate-pulse" />
          </div>
          
          <h1 className="text-4xl pb-2 font-bold text-white">
            Congratulations!
          </h1>
          
          <h2 className="text-xl font-medium mb-8">
            You have successfully scheduled your appointment!
          </h2>
          
          <p className="text-gray-300 mb-8">
            We&apos;ve sent a confirmation email with all the details. Our team is looking forward to serving you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <Link href="/" 
                  className="bg-info text-white py-3 px-6 rounded-lg transition-all transform hover:brightness-110 hover:saturate-125 hover:scale-[1.02] flex-1 text-center shadow">
              Return Home
            </Link>
            <Link href="/myAccount" 
                  className="bg-info text-white py-3 px-6 rounded-lg transition-all transform hover:brightness-110 hover:saturate-125 hover:scale-[1.02] flex-1 text-center shadow">
              My Account
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
