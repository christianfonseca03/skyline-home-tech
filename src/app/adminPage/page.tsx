"use client";

import { useEffect, useState } from "react";
import Header from "../components/Header";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import Head from "next/head";

export default function AdminPage() {
  const { databaseUser } = useDatabaseUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [allowContact, setAllowContact] = useState(false);
  const [hasXfinity, setHasXfinity] = useState(false);

  useEffect(() => {
    if (!databaseUser?.isAdmin) {
      window.location.href = "/";
    }
  }, [databaseUser]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch(`/api/adminCreateUser/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          hasXfinity,
          allowContact
        }),
      });

      if (response.ok) {
        setShowSuccessAlert(true);
        setTimeout(() => setShowSuccessAlert(false), 3500);
        setName("");
        setEmail("");
        setPhone("");
      } else {
        const errorData = await response.json();
        setErrorMessage(errorData.error || "Failed to create user");
      }
    } catch (error) {
      setErrorMessage("An error occurred while creating the user");
    }
  };

  return (
    <>
      <Head>
        <title>Admin</title>
      </Head>
      <Header />
      <main className="pt-14 bg-bgBlue-200 min-h-screen text-white flex flex-col items-center">
        <div className="bg-bgBlue-300 w-full md:w-4/5 max-w-3xl rounded-xl shadow-xl flex flex-col items-center px-6 md:px-10 py-10">
          <h1 className="w-full text-left text-2xl font-semibold mb-6">Admin</h1>
          {showSuccessAlert && (
            <p className="text-green-500">User created successfully!</p>
          )}
          {errorMessage && <p className="text-red-500">{errorMessage}</p>}
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Name"
              className="input input-ghost w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="input input-ghost w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="input input-ghost w-full md:col-span-2"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <div className="form-control w-full md:col-span-2">
              <label className="label cursor-pointer">
                <span className="label-text text-white">
                  Allow Skyline to call or text you about scheduling and
                  promotions
                </span>
                <input
                  type="checkbox"
                  className="checkbox checkbox-accent"
                  checked={allowContact}
                  onChange={(e) => setAllowContact(e.target.checked)}
                />
              </label>
            </div>
            <div className="form-control w-full md:col-span-2">
              <label className="label cursor-pointer">
                <span className="label-text text-white">
                  Do you have Xfinity/DirecTV?
                </span>
                <input
                  type="checkbox"
                  className="checkbox checkbox-accent"
                  checked={hasXfinity}
                  onChange={(e) => setHasXfinity(e.target.checked)}
                />
              </label>
            </div>
            <div className="form-control w-full md:col-span-2">
              <label className="label cursor-pointer">
                <span className="label-text text-white">
                  I agree to Skyline Home Technologies&apos; terms and conditions and
                  privacy policy
                </span>
                <input type="checkbox" className="checkbox checkbox-accent" />
              </label>
            </div>
            <input
              type="submit"
              value="Submit"
              className="btn btn-outline btn-accent md:col-span-2 mt-2"
            />
          </form>
        </div>
      </main>
    </>
  );
}
