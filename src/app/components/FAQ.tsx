"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQItem, residentialFaqItems } from "../data/faqs";

function FAQRow({ item, idx, openIndex, setOpenIndex }: { item: FAQItem; idx: number; openIndex: number | null; setOpenIndex: (i: number | null) => void }) {
  const isOpen = openIndex === idx;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    if (isOpen) {
      const next = el.scrollHeight;
      setHeight(next);
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  return (
    <div className="rounded-2xl bg-transparent border border-secondary/40">
      <button
        onClick={() => setOpenIndex(isOpen ? null : idx)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between p-5 text-base-content"
      >
        <span className="font-medium">{item.question}</span>
        <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`} />
      </button>
      <div
        ref={wrapperRef}
        style={{ height, transition: "height 250ms ease-in-out", willChange: "height" }}
        className={`overflow-hidden ${isOpen ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
        aria-hidden={!isOpen}
      >
        <div ref={innerRef} className="px-5 pb-5">
          <p className="text-secondary-content/80">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 px-6 flex flex-col items-center">
      <h2 className="text-3xl lg:text-4xl font-light text-center mb-8 text-base-content">Frequently Asked Questions</h2>
      <div className="w-full max-w-2xl space-y-4">
        {residentialFaqItems.map((item, idx) => (
          <FAQRow key={item.question} item={item} idx={idx} openIndex={openIndex} setOpenIndex={setOpenIndex} />
        ))}
      </div>
    </section>
  );
}
