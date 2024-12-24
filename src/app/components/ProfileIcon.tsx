import { CircleUser } from "lucide-react";
import { useCheckSession } from "./utils/useCheckSession";
import Link from "next/link";
import { useClerk } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useDatabaseUser } from "./utils/useDatabaseUser";

export default function ProfileIcon() {
  const { databaseUser } = useDatabaseUser();
  const sessionExists = useCheckSession();
  const { signOut } = useClerk();
  const [logoutCompleted, setLogoutCompleted] = useState(false);

  const handleLogout = async () => {
    await signOut();
    localStorage.clear();
    setLogoutCompleted(true);
    window.location.reload();
  };
  useEffect(() => {
    if (logoutCompleted) {
      const timer = setTimeout(() => {
        setLogoutCompleted(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [logoutCompleted]);
  return (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-ghost btn-circle avatar"
      >
        <CircleUser />
      </div>

      {sessionExists ? (
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-bgBlue-300 rounded-box w-52"
        >
          <li>
            <Link
              href={databaseUser?.isAdmin ? "/adminPage" : "/myAccount"}
              className="justify-between"
            >
              {databaseUser?.isAdmin ? "Admin" : "My Account"}
            </Link>
          </li>
          <li>
            <button onClick={handleLogout}>Logout</button>
          </li>{" "}
        </ul>
      ) : (
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-bgBlue-300 rounded-box w-52"
        >
          <li>
            <Link href={"/login"} className="justify-between">
              Login
            </Link>
          </li>
        </ul>
      )}
      {logoutCompleted && (
        <div
          role="alert"
          className="alert alert-success fixed top-0 left-0 right-0 mx-auto max-w-screen-md mt-4 bg-accent"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 shrink-0 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Logout successful!</span>
        </div>
      )}
    </div>
  );
}
