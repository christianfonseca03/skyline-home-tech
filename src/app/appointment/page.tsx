"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import { useOrders } from "../components/utils/useOrders";
import { useCart } from "../components/utils/useCart";

export default function Appointment() {
  const { userOrders, isLoading, error } = useOrders();
  const [orderDuration, setOrderDuration] = useState<number | null>(null);
  const [isReady, setIsReady] = useState(false);
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart(); 
  }, []);

  useEffect(() => {
    if (userOrders && Array.isArray(userOrders)) {
      let biggestId = 0;
      userOrders.forEach((order) => {
        if (order.id > biggestId) {
          biggestId = order.id;
        }
      });

      const newestOrder = userOrders.find((order) => order.id === biggestId);

      if (newestOrder?.duration) {
        setOrderDuration(newestOrder.duration);
      }
    }
  }, [userOrders]);

  useEffect(() => {
    if (orderDuration !== null) {
      setIsReady(true);
    }
  }, [orderDuration]);

  if (isLoading || !isReady) {
    return (
      <h1 className="bg-bgBlue-300 text-white min-h-screen min-w-screen text-center text-xl pt-4">
        Loading Calendar avaiability...
      </h1>
    );
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <div className="bg-bgBlue-300 text-white min-h-screen flex flex-col items-center">
      <Header />
      <h1 className="my-4 text-lg">Set Up Appointment Date</h1>
      <Cal
        namespace={`${orderDuration} Hour Appointment`}
        calLink={`skyline-home-tech/${orderDuration}-hour-appointment`}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
        config={{ layout: "month_view", className: "cal" }}
      />
    </div>
  );
}
