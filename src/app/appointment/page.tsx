"use client";

import Cal from "@calcom/embed-react";
import { useEffect } from "react";
import Header from "../components/Header";
import { useOrders } from "../components/utils/useOrders";
import { useCart } from "../components/utils/useCart";

export default function Appointment() {
  const { clearCart } = useCart();
  const { userOrders, isLoading, error } = useOrders();

  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
