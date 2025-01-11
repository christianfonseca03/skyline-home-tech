import { useQuery } from "@tanstack/react-query";
import { useDatabaseUser } from "./useDatabaseUser";

interface OrderItem {
  name: string;
  quantity: number;
}

interface Orders {
  id: number;
  client_id: number;
  order_date: Date;
  total_value: number;
  status: string;
  items?: OrderItem[];
  duration: number;
}

const fetchOrders = async (
  clerkUserId: string | undefined
): Promise<Orders[]> => {
  const res = await fetch(`/api/orders/${clerkUserId}`);
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  return res.json();
};

export const useOrders = () => {
  const user = useDatabaseUser();
  const clerkUserId = user.databaseUser?.clerk_user_id;

  const queryFn = () => fetchOrders(clerkUserId!);

  const {
    data: userOrders,
    isLoading,
    error,
  } = useQuery<Orders[], Error>({
    queryKey: ["userOrders", clerkUserId],
    queryFn,
    enabled: !!clerkUserId,
  });

  return { userOrders, isLoading, error };
};
