"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FAQItem, businessFaqItems, residentialFaqItems } from "../data/faqs";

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
    <div className="rounded-2xl border border-secondary/40 bg-[#0e1a2d]/90">
      <button
        onClick={() => setOpenIndex(isOpen ? null : idx)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-base-content"
      >
        <span className="font-medium text-left text-sm sm:text-base">{item.question}</span>
        <ChevronDown
          className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`}
        />
      </button>
      <div
        style={{
          height,
          transition: "height 250ms ease-in-out",
          willChange: "height",
        }}
        className={`overflow-hidden ${isOpen ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
        aria-hidden={!isOpen}
      >
        <div ref={innerRef} className="px-4 pb-4 sm:px-5 sm:pb-5">
          <p className="text-secondary-content/85 text-sm sm:text-base">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [openResidentialIndex, setOpenResidentialIndex] = useState<number | null>(null);
  const [openBusinessIndex, setOpenBusinessIndex] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="relative pt-24 md:pt-28 pb-12 md:pb-16 bg-homePageGray-100 min-h-screen w-full text-base-content overflow-x-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_12%,rgba(13,162,231,0.12),transparent_32%),radial-gradient(circle_at_86%_78%,rgba(59,130,246,0.14),transparent_30%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(140deg,rgba(255,255,255,0.02)_0%,transparent_18%,rgba(255,255,255,0.015)_35%,transparent_52%,rgba(255,255,255,0.02)_74%,transparent_100%)]" />

        <section className="container mx-auto px-4 max-w-6xl">
          <div className="rounded-2xl border border-secondary/35 bg-[#0b1628]/90 p-5 sm:p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            <p className="text-accent/90 text-xs tracking-[0.2em] uppercase font-semibold text-center">
              FAQ
            </p>
            <h1 className="mt-3 text-3xl lg:text-5xl font-semibold text-center">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 text-secondary-content/80 text-center max-w-3xl mx-auto">
              Quick answers for homeowners and businesses in one place.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-6xl mt-8 sm:mt-10 md:mt-12">
          <div className="rounded-2xl border border-secondary/35 bg-[#0e1a2d]/95 p-5 sm:p-6 md:p-8 shadow-[0_12px_28px_rgba(0,0,0,0.28)]">
            <p className="text-accent/90 text-xs tracking-[0.2em] uppercase font-semibold">
              Residential FAQ
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold">Homeowner Support Questions</h2>
            <div className="mt-5 space-y-3 sm:space-y-4">
              {residentialFaqItems.map((item, idx) => (
                <FAQRow
                  key={item.question}
                  item={item}
                  idx={idx}
                  openIndex={openResidentialIndex}
                  setOpenIndex={setOpenResidentialIndex}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-6xl mt-8 sm:mt-10 md:mt-12">
          <div className="rounded-2xl border border-secondary/35 bg-[#0e1a2d]/95 p-5 sm:p-6 md:p-8 shadow-[0_12px_28px_rgba(0,0,0,0.28)]">
            <p className="text-accent/90 text-xs tracking-[0.2em] uppercase font-semibold">
              Business FAQ
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold">Business Tech Support Questions</h2>
            <div className="mt-5 space-y-3 sm:space-y-4">
              {businessFaqItems.map((item, idx) => (
                <FAQRow
                  key={item.question}
                  item={item}
                  idx={idx}
                  openIndex={openBusinessIndex}
                  setOpenIndex={setOpenBusinessIndex}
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
