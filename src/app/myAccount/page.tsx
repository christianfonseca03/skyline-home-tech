"use client";

import Link from "next/link";
import Header from "../components/Header";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import OrdersByUser from "../components/OrdersByUser";
import { useState } from "react";

export default function MyAccount() {
  const { databaseUser, isLoading, error } = useDatabaseUser();
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [cellphone, setCellphone] = useState("");
  const [message, setMessage] = useState("");
  const [address, setAddress] = useState("");
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showSuccessPhoneAlert, setShowSuccessPhoneAlert] = useState(false);

  const handleSubmitAddress = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      console.log(address, "endereço de merda");
      const response = await fetch(
        `/api/updateAddress/${databaseUser?.clerk_user_id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ address }),
        }
      );

      if (response.ok) {
        setShowSuccessAlert(true);
        setTimeout(() => setShowSuccessAlert(false), 3500);
        window.location.reload();
      } else {
        const errorData = await response.json();
        setMessage(errorData.error || "Erro ao atualizar usuário");
      }
    } catch (error) {
      setMessage("Erro ao atualizar usuário");
    }
  };

  const handleSubmitPhoneNumber = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `/api/updatePhoneNumber/${databaseUser?.clerk_user_id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ cellphone }),
        }
      );

      if (response.ok) {
        setShowSuccessPhoneAlert(true);
        setTimeout(() => setShowSuccessPhoneAlert(false), 3500);
      } else {
        const errorData = await response.json();
        setMessage(errorData.error || "Erro ao atualizar usuário");
      }
    } catch (error) {
      setMessage("Erro ao atualizar usuário");
    }
  };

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
      <main className="pt-14 bg-bgBlue-200 min-h-screen text-white flex flex-col items-center">
        {showSuccessAlert && (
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
            <span>Address updated!</span>
          </div>
        )}
        {showSuccessPhoneAlert && (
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
            <span>Phone number updated!</span>
          </div>
        )}
        {databaseUser ? (
          <div className="bg-bgBlue-300 h-3/4 w-full md:w-4/5 xl:px-80 md:px-20 lg:px-36 shadow-xl flex flex-col justify-center items-center">
            <h1 className="text-center pt-10 text-xl">
              {databaseUser?.name} Account
            </h1>
            <form
              className="grid grid-cols-2 gap-4 pt-4 md:w-full w-5/6"
              onSubmit={handleSubmitAddress}
            >
              <input
                type="text"
                placeholder="Street"
                className="input input-ghost w-full max-w-xs mr-2"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="City"
                className="input input-ghost w-full max-w-xs mr-2"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="State"
                className="input input-ghost w-full max-w-xs mr-2"
                value={state}
                onChange={(e) => setState(e.target.value)}
                required
              />
              <input
                type="number"
                placeholder="ZIP Code"
                className="input input-ghost w-full max-w-xs mr-2"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                required
              />
              {databaseUser.address ? (
                <input
                  type="number"
                  placeholder={databaseUser.address}
                  className="input  input-ghost text-sm col-span-2"
                  readOnly
                />
              ) : (
                <></>
              )}
              <input
                onClick={() =>
                  setAddress(`${street}, ${city}, ${state}, ${zipCode}`)
                }
                type="submit"
                value="Submit"
                className="btn btn-outline btn-accent col-span-2"
              />
            </form>
            <form className="pt-4 flex" onSubmit={handleSubmitPhoneNumber}>
              <input
                type="number"
                placeholder={
                  databaseUser.cellphone
                    ? `Phone: ${databaseUser.cellphone}`
                    : "Phone number"
                }
                className="input input-ghost w-full max-w-xs mr-2"
                value={cellphone}
                onChange={(e) => setCellphone(e.target.value)}
              />
              <input
                type="submit"
                value="Submit"
                className="btn btn-outline btn-accent"
              />
            </form>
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
