"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import Header from "../components/Header";
import { useOrders } from "../components/utils/useOrders";
// Removemos limpeza de carrinho aqui; será feita na sucessPage

export default function Appointment() {
  const { userOrders, isLoading, error } = useOrders();

  // Escuta evento de agendamento do Cal e redireciona para a sucessPage
  useEffect(() => {
    (async () => {
      const cal = await getCalApi();
      cal("on", {
        action: "bookingSuccessful",
        callback: () => {
          try {
            sessionStorage.setItem("appointment_scheduled", "1");
          } catch {}
          window.location.href = "/sucessPage";
        },
      });
      cal("on", {
        action: "bookingSuccessfulV2",
        callback: () => {
          try {
            sessionStorage.setItem("appointment_scheduled", "1");
          } catch {}
          window.location.href = "/sucessPage";
        },
      });
    })();
  }, []);

  const biggestId = Math.max(...(userOrders ?? [])?.map((order) => order.id));
  const orderDuration = userOrders?.find(
    (order) => order.id === biggestId
  )?.duration;

  if (isLoading || !orderDuration) {
    return (
      <h1 className="bg-homePageGray-100 text-white min-h-screen min-w-screen text-center text-xl pt-4">
        Loading Calendar avaiability...
      </h1>
    );
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <div className="bg-homePageGray-100 text-white min-h-screen flex flex-col items-center">
      <Header />
      <h1 className="my-4 text-lg pt-28">Set Up Appointment Date</h1>
      <Cal
        key={orderDuration}
        namespace={`${orderDuration} Hour Appointment`}
        calLink={`skyline-home-tech/${orderDuration}-hour-appointment`}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
        config={{ layout: "month_view", className: "cal" }}
      />
    </div>
  );
}
