import { CircleUser } from "lucide-react";
import { useCheckSession } from "./utils/useCheckSession";
import Link from "next/link";
import { useClerk } from "@clerk/nextjs";

export default function ProfileIcon() {
  const sessionExists = useCheckSession();
  const { signOut } = useClerk();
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
            <a className="justify-between">My account</a>
          </li>
          <li>
            <button onClick={() => signOut({ redirectUrl: "/" })}>
              Logout
            </button>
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
    </div>
  );
}
