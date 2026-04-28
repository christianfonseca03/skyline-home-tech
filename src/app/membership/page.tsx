"use client";

import Link from "next/link";
import Header from "../components/Header";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import Footer from "../components/Footer";
import { useState } from "react";
import {
  ArrowRight,
  BadgePercent,
  Building2,
  CheckCircle2,
  Headset,
  MapPin,
  ShieldCheck,
} from "lucide-react";


export default function Membership() {
  const { databaseUser, isLoading, error } = useDatabaseUser();
  const [message, setMessage] = useState(false);
  const handleMessageTrue = () => setMessage(true);
  const handlePayment = async (id: string) => {
    try {
      const response = await fetch(`api/membershipPayment/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });
      const body = await response.json();
      window.open(body.url, "_self");
    } catch (error) {}
  };
  if (isLoading)
    return (
      <div className="bg-homePageGray-100 text-white flex flex-col justify-center items-center pt-16 h-screen">
        Loading...
      </div>
    );
  if (error) return <div>Error: {error.message}</div>;

  return (
    <>
      <Header />
      <main className="relative pt-24 md:pt-28 pb-12 md:pb-16 bg-homePageGray-100 min-h-screen w-full text-base-content overflow-x-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />
        <div className="container mx-auto px-4 max-w-6xl">
          <section className="rounded-2xl border border-secondary/30 bg-gradient-to-br from-secondary/35 via-secondary/25 to-accent/10 p-5 sm:p-6 md:p-10 shadow-xl">
            <p className="text-accent/90 text-xs tracking-[0.2em] uppercase font-semibold">
              Residential Membership
            </p>
            <h1 className="mt-4 text-3xl lg:text-5xl font-light leading-tight">
              At Home Tech Support, Everywhere You Need It
            </h1>
            <p className="mt-4 max-w-4xl text-secondary-content/80 text-base lg:text-lg leading-relaxed">
              Your gadgets come from all corners, but when it comes to service,
              we are your one-stop solution. Local expertise. Never outsourced,
              always reliable.
            </p>
            <p className="mt-3 max-w-4xl text-secondary-content/80 text-sm sm:text-base leading-relaxed">
              Unlike big-box providers, our Utah team delivers personalized
              support with clear communication, from quick troubleshooting to
              advanced in-home installations.
            </p>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-6 items-start">
              <div className="rounded-2xl border border-secondary/40 bg-secondary/35 p-4 sm:p-5">
                <h2 className="text-2xl sm:text-3xl font-light text-base-content">
                  Why Homeowners Choose Skyline
                </h2>
                <div className="mt-4 divide-y divide-secondary/40">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full border border-accent/25 bg-accent/10 flex items-center justify-center shrink-0">
                        <BadgePercent className="h-4 w-4 text-accent" />
                      </div>
                      <p className="text-sm sm:text-base text-secondary-content/90">
                        Up to <span className="text-base-content font-medium">60% off</span>{" "}
                        services with membership pricing.
                      </p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full border border-accent/25 bg-accent/10 flex items-center justify-center shrink-0">
                        <Headset className="h-4 w-4 text-accent" />
                      </div>
                      <p className="text-sm sm:text-base text-secondary-content/90">
                        Unlimited on-call troubleshooting for day-to-day tech
                        issues.
                      </p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full border border-accent/25 bg-accent/10 flex items-center justify-center shrink-0">
                        <ShieldCheck className="h-4 w-4 text-accent" />
                      </div>
                      <p className="text-sm sm:text-base text-secondary-content/90">
                        A non-biased tech partner to help with smart purchase
                        decisions.
                      </p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full border border-accent/25 bg-accent/10 flex items-center justify-center shrink-0">
                        <MapPin className="h-4 w-4 text-accent" />
                      </div>
                      <p className="text-sm sm:text-base text-secondary-content/90">
                        Local, trusted support when you need installation or
                        guidance.
                      </p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-accent/30 bg-gradient-to-b from-accent/15 to-secondary/30 p-5 shadow-lg">
                <p className="text-sm text-secondary-content/80">Pricing</p>
                <h3 className="mt-1 text-3xl font-light text-accent">
                  $199.<span className="text-lg">99</span>{" "}
                  <span className="text-base text-secondary-content/80">/ year</span>
                </h3>
                <p className="mt-3 text-secondary-content/80 text-sm sm:text-base">
                  Save up to 60% on your next service and get unlimited support.
                </p>

                {databaseUser ? (
                  <>
                    {databaseUser?.member ? (
                      <div
                        role="button"
                        className="mt-5 rounded-full h-12 px-6 text-sm bg-secondary/30 border border-secondary/40 text-base-content flex items-center justify-center"
                      >
                        Already a member!
                      </div>
                    ) : (
                      <button
                        className="mt-5 btn btn-accent rounded-full w-full text-sm sm:text-base shadow-md hover:brightness-110"
                        onClick={() => {
                          handlePayment(databaseUser.clerk_user_id);
                        }}
                      >
                        Become a Residential Member
                      </button>
                    )}
                  </>
                ) : (
                  <div>
                    <button
                      className="mt-5 btn btn-accent rounded-full w-full text-sm sm:text-base shadow-md hover:brightness-110"
                      onClick={handleMessageTrue}
                    >
                      Become a Residential Member
                    </button>
                    {message ? (
                      <p className="text-red-500 text-sm mt-2 text-center">
                        Please login first!
                      </p>
                    ) : null}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-secondary/30 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 rounded-full border border-accent/35 bg-accent/10 flex items-center justify-center shrink-0">
                  <Building2 className="h-7 w-7 text-accent" />
                </div>
                <div>
                <h3 className="text-2xl font-light">Need support for your business?</h3>
                <p className="mt-2 text-secondary-content/80 text-sm sm:text-base max-w-2xl">
                  Skyline also offers Business Membership options for small
                  businesses that need reliable technology support.
                </p>
                </div>
              </div>
              <Link
                href="/business"
                className="btn btn-outline btn-accent rounded-full px-8 w-full md:w-auto text-sm sm:text-base hover:bg-accent/10"
              >
                View Business Membership
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
