import { useQuery } from "@tanstack/react-query";
import { useDatabaseUser } from "./useDatabaseUser";

interface Orders {
  id: number;
  client_id: number;
  order_date: Date;
  total_value: number;
  status: string;
}

const fetchOrders = async (userId: number | undefined): Promise<Orders[]> => {
  const res = await fetch(`/api/orders/${userId}`);
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  return res.json();
};

export const useOrders = () => {
  const user = useDatabaseUser();
  const userId = user.databaseUser?.id;

  const queryFn = () => fetchOrders(userId!);

  const {
    data: userOrders,
    isLoading,
    error,
  } = useQuery<Orders[], Error>({
    queryKey: ["userOrders", userId],
    queryFn,
    enabled: !!userId,
  });

  return { userOrders, isLoading, error };
};
