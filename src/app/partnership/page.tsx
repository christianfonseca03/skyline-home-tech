"use client";

import Link from "next/link";
import { Handshake, Building2, ShieldCheck, Home, Hammer } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const partnerTypes = [
  {
    title: "Property Managers",
    description:
      "Provide premium move-in amenities, create better move-in experiences, capture stronger reviews, and help prevent issues such as residents damaging walls during TV or technology installations.",
    icon: Building2,
  },
  {
    title: "HOAs",
    description:
      "Provide a strong backup to maintenance teams and fill the technology gaps they may not be able to handle.",
    icon: ShieldCheck,
  },
  {
    title: "Home Builders",
    description:
      "Assist with low-voltage work, smart home integration, and support home buyers after move-in so they enjoy the home even more.",
    icon: Home,
  },
  {
    title: "Contractors",
    description:
      "Complement your work after a space is finished by supporting the technology the client will use in that space.",
    icon: Hammer,
  },
];

const partnershipHighlights = [
  "Create better move-in and client onboarding experiences",
  "Strengthen your service offering without adding full-time overhead",
  "Give customers a trusted local technology partner they can rely on",
];

export default function PartnershipPage() {
  return (
    <>
      <Header />
      <main className="relative pt-24 md:pt-28 pb-12 md:pb-16 bg-homePageGray-100 min-h-screen w-full text-base-content overflow-x-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />
        <div className="absolute top-24 -left-24 -z-10 h-72 w-72 rounded-full bg-info/10 blur-3xl" />
        <div className="absolute bottom-0 -right-24 -z-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

        <section className="container mx-auto px-4 max-w-6xl">
          <div className="relative overflow-hidden rounded-2xl border border-secondary/30 bg-secondary/30 p-5 sm:p-6 md:p-10 shadow-lg">
            <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-info/10 blur-3xl" />
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/40 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-secondary-content/90">
                  <Handshake className="h-4 w-4 text-accent" />
                  Local Business Partnerships
                </div>
                <h1 className="mt-4 sm:mt-5 text-3xl lg:text-5xl font-light leading-tight text-base-content">
                  Partner With Skyline Home Technologies
                </h1>
                <p className="mt-4 text-secondary-content/80 text-base lg:text-lg max-w-3xl leading-relaxed">
                  Skyline helps businesses elevate their service experience with
                  practical, local technology support.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                  <Link
                    href="/consultation"
                    className="btn btn-accent rounded-full px-8 w-full sm:w-auto text-sm sm:text-base"
                  >
                    Schedule a Partnership Meeting
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-secondary/40 bg-secondary/40 p-5 sm:p-6 lg:mt-2 w-full max-w-md mx-auto">
                <h2 className="text-xl font-medium text-base-content">
                  Why Teams Partner With Skyline
                </h2>
                <ul className="mt-4 space-y-3 text-secondary-content/80 text-sm sm:text-base">
                  {partnershipHighlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-6xl mt-8 sm:mt-10 md:mt-12">
          <h2 className="text-3xl lg:text-4xl font-light text-base-content text-center">
            Who We Partner Best With
          </h2>
          <p className="mt-2 text-secondary-content/80 text-base lg:text-lg text-center">
            Built for teams that want to add more value to every client
            experience.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {partnerTypes.map((partner) => {
              const Icon = partner.icon;
              return (
                <article
                  key={partner.title}
                  className="group rounded-2xl border border-secondary/30 bg-secondary/30 p-5 sm:p-6 shadow-lg hover:border-accent/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="h-11 w-11 rounded-xl bg-secondary/40 ring-1 ring-accent/30 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="mt-4 text-xl font-medium text-base-content">
                    {partner.title}
                  </h3>
                  <p className="mt-2 text-secondary-content/80 text-sm sm:text-base leading-relaxed">
                    {partner.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-6xl mt-8 sm:mt-10 md:mt-12">
          <div className="rounded-2xl border border-secondary/30 bg-secondary/30 p-5 sm:p-6 md:p-8 shadow-lg text-center">
            <h2 className="text-3xl lg:text-4xl font-light text-base-content leading-tight">
              Let&apos;s Build Better Service Together
            </h2>
            <p className="mt-3 text-secondary-content/80 text-base lg:text-lg max-w-3xl mx-auto">
              If your business would like to use Skyline&apos;s services to make
              your own service better, schedule a meeting below.
            </p>
            <div className="mt-6">
              <Link
                href="/consultation"
                className="btn btn-accent rounded-full px-8 w-full sm:w-auto text-sm sm:text-base"
              >
                Schedule a Partnership Meeting
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
