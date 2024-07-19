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
        console.log({ data });
        setIsMember(data.isMember);
      });
  }, []);
  console.log(isMember);
  return isMember;
};
