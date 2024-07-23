import { useOrders } from "./utils/useOrders";

export default function OrdersByUser() {
  const { userOrders, isLoading, error } = useOrders();
  if (isLoading) return <h1>Orders loading</h1>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <section>
      <h1>Orders:</h1>
      {userOrders ? (
        userOrders.map((order) => (
          <ul>
            <li>{order.status}</li>
          </ul>
        ))
      ) : (
        <p>You don't have any order yet!</p>
      )}
    </section>
  );
}
