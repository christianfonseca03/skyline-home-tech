"use client";

import { useEffect, useState } from "react";
import Header from "../components/Header";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";

export default function AdminPage() {
  const { databaseUser } = useDatabaseUser();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [allowContact, setAllowContact] = useState(false);
  const [hasXfinity, setHasXfinity] = useState(false);
  const [freeTrial, setFreeTrial] = useState(false);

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
          allowContact,
          address,
          freeTrial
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
      <Header />
      <main className="pt-14 bg-bgBlue-200 min-h-screen text-white flex flex-col items-center">
        <div className="bg-bgBlue-300 h-3/4 w-full md:w-4/5 xl:px-80 md:px-20 lg:px-36 shadow-xl flex flex-col justify-center items-center">
          <h1 className="text-center pt-10 text-xl">Membership Sign Up</h1>
          {showSuccessAlert && (
            <p className="text-green-500">User created successfully!</p>
          )}
          {errorMessage && <p className="text-red-500">{errorMessage}</p>}
          <form
            className="grid grid-cols-2 gap-4 pt-4 md:w-full w-5/6"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Name"
              className="input input-ghost w-full max-w-xs mr-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="input input-ghost w-full max-w-xs mr-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="input input-ghost w-full max-w-xs mr-2"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Address"
              className="input input-ghost w-full max-w-xs mr-2"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
            <div className="form-control row-start-3 w-full col-span-2">
              <label className="label cursor-pointer">
                <span className="label-text text-white">
                  Allow Skyline to call or text you about information
                  schedulling/and promotions
                </span>
                <input
                  type="checkbox"
                  className="checkbox checkbox-accent"
                  checked={allowContact}
                  onChange={(e) => setAllowContact(e.target.checked)}
                />
              </label>
            </div>
            <div className="form-control row-start-4 w-full col-span-2">
              <label className="label cursor-pointer">
                <span className="label-text text-white">
                  Do you have Xfinity/DirectTV?
                </span>
                <input
                  type="checkbox"
                  className="checkbox checkbox-accent"
                  checked={hasXfinity}
                  onChange={(e) => setHasXfinity(e.target.checked)}
                />
              </label>
            </div>
            <div className="form-control row-start-5 w-full col-span-2">
              <label className="label cursor-pointer">
                <span className="label-text text-white">
                  3 month free trial?
                </span>
                <input
                  type="checkbox"
                  className="checkbox checkbox-accent"
                  checked={freeTrial}
                  onChange={(e) => setFreeTrial(e.target.checked)}
                />
              </label>
            </div>
            <div className="form-control row-start-6 w-full col-span-2">
              <label className="label cursor-pointer">
                <span className="label-text text-white">
                  I, the client, agree to Skyline Home Technologies terms and
                  conditions and privacy policy
                </span>
                <input type="checkbox" className="checkbox checkbox-accent" />
              </label>
            </div>
            <input
              type="submit"
              value="Submit"
              className="btn btn-outline btn-accent col-span-2  mb-10"
            />
          </form>
        </div>
      </main>
    </>
  );
}
