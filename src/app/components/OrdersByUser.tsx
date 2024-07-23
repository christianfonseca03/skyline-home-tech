import { useOrders } from "./utils/useOrders";

export default function OrdersByUser() {
  const { userOrders, isLoading, error } = useOrders();
  if (isLoading) return <h1>Orders loading</h1>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <section>
      <h1 className="text-center">Orders:</h1>
      <ul>
        {userOrders ? (
          userOrders.map((order) => (
            <div key={order.id}>
              <li className="list-decimal">{order.status}</li>
            </div>
          ))
        ) : (
          <p>No orders to show</p>
        )}
      </ul>
    </section>
  );
}
