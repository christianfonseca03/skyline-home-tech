"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  Hammer,
  Home,
  ShieldCheck,
  Users2,
} from "lucide-react";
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
  const scheduleButtonClass =
    "btn rounded-full bg-primary text-primary-content border border-accent/50 px-6 sm:px-8 text-sm sm:text-base shadow-md transition-all duration-200 hover:bg-[#0f5f95] hover:text-white hover:border-[#3aa9f0] hover:shadow-[0_0_0_2px_rgba(13,162,231,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60";

  return (
    <>
      <Header />
      <main className="relative pt-24 md:pt-28 pb-12 md:pb-16 bg-homePageGray-100 min-h-screen w-full text-base-content overflow-x-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_12%,rgba(13,162,231,0.12),transparent_32%),radial-gradient(circle_at_82%_76%,rgba(37,99,235,0.14),transparent_30%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(140deg,rgba(255,255,255,0.02)_0%,transparent_18%,rgba(255,255,255,0.015)_35%,transparent_52%,rgba(255,255,255,0.02)_74%,transparent_100%)]" />

        <section className="container mx-auto px-4 max-w-6xl">
          <div className="relative overflow-hidden rounded-2xl border border-secondary/35 bg-[#0b1628]/90 p-5 sm:p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(13,162,231,0.08)_0%,transparent_28%,transparent_64%,rgba(99,102,241,0.07)_100%)] pointer-events-none" />
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-10 items-center">
              <div>
                <div className="inline-flex items-center rounded-full px-1 text-xs sm:text-sm tracking-[0.18em] uppercase text-accent/95 font-semibold">
                  Partnership
                </div>
                <h1 className="mt-3 sm:mt-4 text-4xl lg:text-5xl font-light leading-[1.05] text-base-content">
                  <span className="block">Stronger Together.</span>
                  <span className="block">Better for Our Clients.</span>
                </h1>
                <p className="mt-4 text-secondary-content/80 text-base lg:text-lg max-w-3xl leading-relaxed">
                  We partner with trusted professionals and businesses to deliver
                  seamless tech solutions and exceptional experiences for our clients.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                  <Link
                    href="/consultation"
                    className={`${scheduleButtonClass} w-full sm:w-auto`}
                  >
                    <CalendarCheck2 className="h-4 w-4" />
                    Schedule a Partnership Meeting
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-secondary/40 bg-[#0f1c31]/95 p-5 sm:p-6 lg:mt-2 w-full max-w-md mx-auto">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl border border-accent/30 bg-accent/10 flex items-center justify-center shrink-0">
                    <Users2 className="h-5 w-5 text-accent" />
                  </div>
                  <h2 className="text-xl font-medium text-base-content">
                    Why Teams Partner With Skyline
                  </h2>
                </div>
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
          <p className="text-accent/90 text-xs tracking-[0.2em] uppercase text-center">
            Who We Partner Best With
          </p>
          <h2 className="mt-2 text-3xl lg:text-5xl font-semibold text-base-content text-center">
            Built for teams that elevate every client experience.
          </h2>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {partnerTypes.map((partner) => {
              const Icon = partner.icon;
              return (
                <article
                  key={partner.title}
                  className="group rounded-2xl border border-secondary/35 bg-[#0e1a2d]/90 p-5 sm:p-6 shadow-[0_12px_28px_rgba(0,0,0,0.28)] hover:border-accent/40 hover:-translate-y-1 transition-all duration-300"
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
          <div className="rounded-2xl border border-secondary/35 bg-[#0e1a2d]/95 p-5 sm:p-6 md:p-8 shadow-[0_12px_28px_rgba(0,0,0,0.28)] text-center">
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
                className={`${scheduleButtonClass} w-full sm:w-auto`}
              >
                <CalendarCheck2 className="h-4 w-4" />
                Schedule a Partnership Meeting
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
