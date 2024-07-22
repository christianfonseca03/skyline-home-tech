"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";

interface DatabaseUser {
  name: string;
  address: string;
  cellphone: string;
  member: boolean;
  email: string;
}

export const useDatabaseUser = () => {
  const { user } = useUser();
  const [databaseUser, setDatabaseUser] = useState<DatabaseUser | null>();

  useEffect(() => {
    if (!user?.id) return;
    fetch(`api/databaseUser/${user?.id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data, "deu?");
        const dataUser = {
          name: data?.name,
          address: data?.address,
          cellphone: data?.cellphone,
          member: data?.member,
          email: data?.email,
        };
        setDatabaseUser(dataUser);
      });
  }, [user?.id]);
  return databaseUser;
};
