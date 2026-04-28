"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Users2,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

type FAQItem = {
  question: string;
  answer: string;
};

const businessFaqItems: FAQItem[] = [
  {
    question: "Can your team help me audit what solutions I'm paying for?",
    answer:
      "Yes. We review internet, phone, and other tech services to reduce waste, improve value, and help you avoid common technology pitfalls.",
  },
  {
    question: "What is the average cost of IT support for a small business?",
    answer:
      "Most small businesses pay anywhere from $100 to $300 per hour for traditional IT contract services. Skyline offers a simpler and more affordable option starting at $200 per month.",
  },
  {
    question: "Do you offer on-site IT support in Salt Lake City?",
    answer:
      "Yes. We provide both remote and in-person support, with a strong focus on hands-on local service.",
  },
  {
    question: "Is outsourced IT better than hiring an employee?",
    answer:
      "For many small businesses, outsourced IT provides expert-level support at a fraction of the cost of hiring a full-time employee.",
  },
  {
    question: "What types of businesses do you work with?",
    answer:
      "We work with small to mid-sized businesses across industries that rely on technology to operate efficiently.",
  },
];

const businessMembershipIncludes = [
  "Lower costs compared to hiring a full-time IT employee.",
  "Save owner and employee time with on-call support.",
  "Get expert guidance during growth and technology changes.",
  "Avoid oversold solutions with non-biased recommendations.",
  "Receive up to 60% off installation fees.",
  "Audit internet, phone, and cellular spending.",
];

const businessHeroHighlights = [
  {
    title: "Built for Small Teams",
    description: "Reliable support without full-time IT overhead.",
    icon: Users2,
  },
  {
    title: "Local and On-Call",
    description: "Hands-on help for urgent, real-world tech issues.",
    icon: MapPin,
  },
  {
    title: "Simple Monthly Model",
    description: "Predictable pricing starting at $200 per month.",
    icon: CalendarCheck2,
  },
];

function FAQRow({
  item,
  idx,
  openIndex,
  setOpenIndex,
}: {
  item: FAQItem;
  idx: number;
  openIndex: number | null;
  setOpenIndex: (i: number | null) => void;
}) {
  const isOpen = openIndex === idx;
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    setHeight(isOpen ? el.scrollHeight : 0);
  }, [isOpen]);

  return (
    <div className="rounded-2xl bg-secondary/50 border border-secondary/40">
      <button
        onClick={() => setOpenIndex(isOpen ? null : idx)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-base-content"
      >
        <span className="font-medium text-left text-sm sm:text-base">{item.question}</span>
        <ChevronDown
          className={`h-5 w-5 transition-transform ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>
      <div
        style={{
          height,
          transition: "height 250ms ease-in-out",
          willChange: "height",
        }}
        className={`overflow-hidden ${
          isOpen ? "opacity-100" : "opacity-0"
        } transition-opacity duration-300`}
        aria-hidden={!isOpen}
      >
        <div ref={innerRef} className="px-4 pb-4 sm:px-5 sm:pb-5">
          <p className="text-secondary-content/85 text-sm sm:text-base">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function BusinessPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const scheduleButtonClass =
    "btn rounded-full bg-primary text-primary-content border border-accent/40 px-6 sm:px-8 text-sm sm:text-base shadow-md hover:brightness-110";

  return (
    <>
      <Header />
      <main className="relative pt-24 md:pt-28 pb-12 md:pb-16 bg-homePageGray-100 min-h-screen w-full text-base-content overflow-x-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_12%,rgba(13,162,231,0.12),transparent_32%),radial-gradient(circle_at_86%_78%,rgba(59,130,246,0.14),transparent_30%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(140deg,rgba(255,255,255,0.02)_0%,transparent_18%,rgba(255,255,255,0.015)_35%,transparent_52%,rgba(255,255,255,0.02)_74%,transparent_100%)]" />

        <section className="container mx-auto px-4 max-w-6xl">
          <div className="relative overflow-hidden rounded-2xl border border-secondary/35 bg-[#0b1628]/90 p-5 sm:p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(13,162,231,0.08)_0%,transparent_28%,transparent_64%,rgba(99,102,241,0.07)_100%)] pointer-events-none" />
            <span className="text-accent/90 text-xs tracking-[0.2em] uppercase font-semibold">
              Salt Lake City + Park City Business Support
            </span>
            <h1 className="mt-4 sm:mt-5 text-3xl lg:text-5xl font-light leading-tight text-base-content">
              Affordable, On-Call Tech Support Starting at $200/Month
            </h1>
            <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {businessHeroHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-secondary/40 bg-secondary/35 p-4"
                >
                  <div className="h-9 w-9 rounded-lg border border-accent/30 bg-accent/10 flex items-center justify-center">
                    <item.icon className="h-4.5 w-4.5 text-accent" />
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-secondary-content/80">
                    {item.title}
                  </p>
                  <p className="mt-1 font-medium text-sm sm:text-base text-base-content">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3 text-secondary-content/80 max-w-4xl text-base lg:text-lg">
              <p className="leading-relaxed">
                Running a business in Salt Lake City or Park City means relying
                on technology every day - Wi-Fi, computers, security systems,
                and phones.
              </p>
              <p className="leading-relaxed">
                But hiring a full-time IT person isn&apos;t always practical.
              </p>
              <p className="leading-relaxed">
                Skyline provides small business IT support on a simple monthly
                plan, so you get expert help when needed without full-time IT
                payroll.
              </p>
              <p className="leading-relaxed text-sm sm:text-base">
                Our local team is known for personalized support and clear
                communication, with hands-on experience that goes beyond
                software-only IT help.
              </p>
            </div>
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
              <Link
                href="/consultation"
                className={`${scheduleButtonClass} w-full sm:w-auto`}
              >
                <CalendarCheck2 className="h-4 w-4" />
                Schedule a Business Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-6xl mt-8 sm:mt-10 md:mt-12">
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
            <div className="bg-[#0e1a2d]/90 border border-secondary/35 rounded-2xl p-5 sm:p-6 md:p-8 shadow-[0_12px_28px_rgba(0,0,0,0.28)]">
              <h2 className="text-3xl lg:text-4xl font-semibold text-base-content leading-tight">
                Business <span className="text-accent">Membership</span>
              </h2>
              <p className="mt-3 sm:mt-4 text-secondary-content/80 text-base lg:text-lg">
                Built for companies that need reliable technology support
                without hiring full-time IT.
              </p>
              <h3 className="mt-5 sm:mt-6 text-lg sm:text-xl font-medium">What&apos;s included:</h3>
              <ul className="mt-4 sm:mt-5 space-y-3 text-secondary-content/90 text-sm sm:text-base">
                {businessMembershipIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0e1a2d]/95 border border-secondary/35 rounded-2xl p-5 sm:p-6 md:p-8 shadow-[0_12px_28px_rgba(0,0,0,0.28)] lg:sticky lg:top-28">
              <h3 className="text-lg sm:text-xl font-medium text-base-content">How we start</h3>
              <p className="mt-3 text-secondary-content/80 text-base">
                We start with a consultation to review your current setup and
                identify where Skyline can create the most value.
              </p>
              <div className="mt-5 sm:mt-6 rounded-xl border border-accent/40 bg-accent/10 p-4">
                <p className="text-xs sm:text-sm text-secondary-content/80">Pricing</p>
                <p className="mt-1 font-medium text-base text-base-content">
                  Business memberships start at $200 per month with one-year
                  agreements and a 40-day trial period.
                </p>
              </div>
              <div className="mt-5 sm:mt-6">
                <Link
                  href="/consultation"
                  className={`${scheduleButtonClass} w-full`}
                >
                  <CalendarCheck2 className="h-4 w-4" />
                  Schedule a Business Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-6xl mt-8 sm:mt-10 md:mt-12">
          <div className="bg-[#0e1a2d]/95 border border-secondary/35 rounded-2xl p-5 sm:p-6 md:p-10 shadow-[0_12px_28px_rgba(0,0,0,0.28)]">
            <h2 className="text-3xl lg:text-4xl font-semibold text-base-content leading-tight">
              Business Tech Support FAQ
            </h2>
            <p className="mt-2 text-secondary-content/80 text-base lg:text-lg">
              Quick answers for common business support questions.
            </p>
            <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-4">
              {businessFaqItems.map((item, idx) => (
                <FAQRow
                  key={item.question}
                  item={item}
                  idx={idx}
                  openIndex={openIndex}
                  setOpenIndex={setOpenIndex}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
