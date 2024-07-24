"use client";

import Link from "next/link";
import Header from "../components/Header";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import OrdersByUser from "../components/OrdersByUser";

export default function MyAccount() {
  const { databaseUser, isLoading, error } = useDatabaseUser();

  if (isLoading)
    return (
      <>
        <Header />
        <main className="pt-14 bg-bgBlue-200 h-screen text-white flex flex-col items-center">
          <h1>Loading...</h1>
        </main>
      </>
    );
  if (error) return <div>Error: {error.message}</div>;

  return (
    <>
      <Header />
      <main className="pt-14 bg-bgBlue-200 h-screen text-white flex flex-col items-center">
        {databaseUser ? (
          <div className="bg-bgBlue-300 h-3/4 w-full md:w-3/4 xl:px-80 md:px-20 lg:px-36 shadow-xl">
            <h1 className="text-center pt-10 text-xl">
              {databaseUser?.name} Account
            </h1>
            <div className="pt-4">
              <input
                type="text"
                placeholder="Address:"
                className="input input-ghost w-full max-w-xs mr-2"
              />
              <input type="submit" value="Submit" className="btn btn-outline btn-accent" />
            </div>
            <div className="pt-4">
              <input
                type="number"
                placeholder="Phone number:"
                className="input input-ghost w-full max-w-xs mr-2"
              />
              <input type="submit" value="Submit" className="btn btn-outline btn-accent" />
            </div>
            <div className="pt-4">
              {databaseUser?.member ? (
                <div className="flex w-full justify-center">
                  <h2 className="mr-4">Membership status: </h2>
                  <span className="text-accent">Already a member!</span>
                </div>
              ) : (
                <div className="flex items-center mt-4">
                  <h2 className="mr-4">Membership status: </h2>
                  <span className="text-red-500 mr-4">Not a member! </span>
                  <button
                    role="button"
                    className="btn btn-sm btn-outline btn-accent rounded-2xl "
                  >
                    <Link href={"/membership"}>Become a member!</Link>
                  </button>
                </div>
              )}
              <OrdersByUser />
            </div>
          </div>
        ) : (
          <>
            <h1>Loading...</h1>
          </>
        )}
      </main>
    </>
  );
}
