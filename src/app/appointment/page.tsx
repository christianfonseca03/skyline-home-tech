"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import Header from "../components/Header";
import { useOrders } from "../components/utils/useOrders";

export default function Appointment() {
  const { userOrders } = useOrders();

  let biggestId = 0;
  if (userOrders && Array.isArray(userOrders)) {
    for (const order of userOrders) {
      if (order.id > biggestId) {
        biggestId = order.id;
      }
    }
  }
  const newestOrder = userOrders?.find((order) => order.id === biggestId);
  const orderDuration = newestOrder?.duration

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
