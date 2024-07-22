"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";

export const useIsMember = (): boolean => {
  const { user } = useUser();
  const [isMember, setIsMember] = useState(false);

  useEffect(() => {
    fetch(`api/isMember/${user?.id}`)
      .then((res) => res.json())
      .then((data) => {
        setIsMember(data.isMember);
      });
  }, [user?.id]);
  return isMember;
};
