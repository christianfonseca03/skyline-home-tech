"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, CheckCircle2 } from "lucide-react";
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

  return (
    <>
      <Header />
      <main className="relative pt-24 md:pt-28 pb-12 md:pb-16 bg-homePageGray-100 min-h-screen w-full text-base-content overflow-x-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />
        <div className="absolute top-20 -left-20 -z-10 h-72 w-72 rounded-full bg-info/10 blur-3xl" />
        <div className="absolute bottom-10 -right-24 -z-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

        <section className="container mx-auto px-4 max-w-6xl">
          <div className="relative overflow-hidden bg-secondary/30 border border-secondary/30 rounded-2xl p-5 sm:p-6 md:p-10 shadow-lg">
            <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
            <span className="inline-flex rounded-full border border-secondary/40 bg-secondary/40 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-secondary-content/90">
              Salt Lake City + Park City Business Support
            </span>
            <h1 className="mt-4 sm:mt-5 text-3xl lg:text-5xl font-light leading-tight text-base-content">
              Affordable, On-Call Tech Support Starting at $200/Month
            </h1>
            <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="rounded-xl border border-secondary/40 bg-secondary/40 p-4">
                <p className="text-xs sm:text-sm text-secondary-content/80">
                  Built for Small Teams
                </p>
                <p className="mt-1 font-medium text-sm sm:text-base text-base-content">
                  Reliable support without full-time IT overhead
                </p>
              </div>
              <div className="rounded-xl border border-secondary/40 bg-secondary/40 p-4">
                <p className="text-xs sm:text-sm text-secondary-content/80">
                  Local and On-Call
                </p>
                <p className="mt-1 font-medium text-sm sm:text-base text-base-content">
                  Hands-on help for urgent, real-world tech issues
                </p>
              </div>
              <div className="rounded-xl border border-secondary/40 bg-secondary/40 p-4 sm:col-span-2 lg:col-span-1">
                <p className="text-xs sm:text-sm text-secondary-content/80">
                  Simple Monthly Model
                </p>
                <p className="mt-1 font-medium text-sm sm:text-base text-base-content">
                  Predictable pricing starting at $200 per month
                </p>
              </div>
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
                className="btn btn-accent rounded-full px-8 w-full sm:w-auto text-sm sm:text-base"
              >
                Schedule a Business Consultation
              </Link>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-6xl mt-8 sm:mt-10 md:mt-12">
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
            <div className="bg-secondary/30 border border-secondary/30 rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg">
              <h2 className="text-3xl lg:text-4xl font-light text-base-content leading-tight">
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

            <div className="bg-secondary/30 border border-secondary/30 rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg lg:sticky lg:top-28">
              <h3 className="text-lg sm:text-xl font-medium text-base-content">How we start</h3>
              <p className="mt-3 text-secondary-content/80 text-base">
                We start with a consultation to review your current setup and
                identify where Skyline can create the most value.
              </p>
              <div className="mt-5 sm:mt-6 rounded-xl border border-accent/40 bg-accent/15 p-4">
                <p className="text-xs sm:text-sm text-secondary-content/80">Pricing</p>
                <p className="mt-1 font-medium text-base text-base-content">
                  Business memberships start at $200 per month with one-year
                  agreements and a 40-day trial period.
                </p>
              </div>
              <div className="mt-5 sm:mt-6">
                <Link
                  href="/consultation"
                  className="btn btn-accent rounded-full w-full text-sm sm:text-base"
                >
                  Schedule a Business Consultation
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-6xl mt-8 sm:mt-10 md:mt-12">
          <div className="bg-secondary/30 border border-secondary/30 rounded-2xl p-5 sm:p-6 md:p-10 shadow-lg">
            <h2 className="text-3xl lg:text-4xl font-light text-base-content leading-tight">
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
