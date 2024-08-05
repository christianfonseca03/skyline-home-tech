import React from "react";
import { useOrders } from "./utils/useOrders";

export default function OrdersByUser() {
  const { userOrders, isLoading, error } = useOrders();
  if (isLoading) return <h1>Orders loading</h1>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <section className="mt-10 w-screen md:w-auto mb-4">
      <h1 className="text-center text-lg pb-4">My orders:</h1>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr className="text-white">
              <th>Order</th>
              <th>Items</th>
              <th>Price</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {userOrders ? (
              userOrders.map((order) => (
                <tr key={order.id}>
                  <th>{order.id}</th>
                  <td>
                    {order.items?.map((item, index) => (
                      <React.Fragment key={index}>
                        {item.quantity}x {item.name} <br />
                      </React.Fragment>
                    ))}
                  </td>
                  <td>${order.total_value}</td>
                  <td>{new Date(order.order_date).toLocaleDateString()}</td>
                  <td>{order.status}</td>
                </tr>
              ))
            ) : (
              <></>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
