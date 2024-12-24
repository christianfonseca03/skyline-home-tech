import { useQuery } from "@tanstack/react-query";
import { useUser } from "@clerk/nextjs";

interface DatabaseUser {
  id: number;
  name: string;
  address: string;
  cellphone: string;
  member: boolean;
  email: string;
  clerk_user_id: string;
  isAdmin: boolean;
}

const fetchDatabaseUser = async (userId: string): Promise<DatabaseUser> => {
  const res = await fetch(`/api/databaseUser/${userId}`);
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  return res.json();
};

export const useDatabaseUser = () => {
  const { user } = useUser();
  const userId = user?.id;

  const queryFn = () => fetchDatabaseUser(userId as string);

  const {
    data: databaseUser,
    error,
    isLoading,
  } = useQuery<DatabaseUser, Error>({
    queryKey: ["databaseUser", userId],
    queryFn,
    enabled: !!userId,
  });

  return { databaseUser, error, isLoading };
};
