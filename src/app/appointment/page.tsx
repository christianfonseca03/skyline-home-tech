"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import Header from "../components/Header";
import { useOrders } from "../components/utils/useOrders";

export default function Appointment() {
  const { userOrders } = useOrders();

  const orderWithMaxId = userOrders?.reduce((maxOrder, currentOrder) => {
    return currentOrder.id > maxOrder.id ? currentOrder : maxOrder;
  }, userOrders[0]);

  const orderDuration = orderWithMaxId ? orderWithMaxId.duration : 0;

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({
        namespace: `${orderDuration} Hour Appointment`,
      });
      cal("ui", {
        cssVarsPerTheme: {
          light: { "cal-brand": "#292929" },
          dark: { "cal-brand": "#1ce3b5" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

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
