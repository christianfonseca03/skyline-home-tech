"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

const items: FAQItem[] = [
  {
    question: "What areas do you service?",
    answer:
      "We proudly serve homeowners and small businesses throughout the Salt Lake Valley — including Riverton, Herriman, Draper, South Jordan, and surrounding communities. If you're a little outside that range, just ask — we're flexible!",
  },
  {
    question: "Do I need to buy the equipment myself?",
    answer:
      "Yes — we don't sell hardware directly. But you don't have to figure it out alone. We'll help you pick the right products for your home and budget, and we'll help you find the best deals from any retailer so you get the most value without the guesswork.",
  },
  {
    question: "What if something stops working after the installation?",
    answer:
      "We stand behind our work. If a tech issue comes up related to our installation, we'll come back and make it right. Members also enjoy priority support and discounted service rates all year long.",
  },
  {
    question: "Do I have to be a member to use your services?",
    answer:
      "Not at all — anyone can schedule service with us. Members simply get extra benefits like lower service pricing, faster scheduling, and a personal on-call tech team whenever they need help.",
  },
  {
    question: "Can your team help me audit the services I'm paying for?",
    answer:
      "Yes. We help businesses get the most value for the lowest cost. We can review your internet and phone bills to confirm everything is set up correctly, and we also provide guidance to help you avoid common business technology pitfalls.",
  },
  {
    question: "What is the average cost of IT support for a small business?",
    answer:
      "Most small businesses pay around $100 to $300 per hour for traditional IT contract services. Skyline offers a simpler and more affordable option starting at $200 per month.",
  },
  {
    question: "Do you offer on-site IT support in Salt Lake City?",
    answer:
      "Yes. We provide both remote and in-person support. Our biggest strength is in-person support, while many IT companies focus mainly on software-only support.",
  },
  {
    question: "Is outsourced IT better than hiring an employee?",
    answer:
      "For many small businesses, outsourced IT delivers expert-level support at a fraction of the cost of a full-time hire.",
  },
  {
    question: "What types of businesses do you work with?",
    answer:
      "We work with small to mid-sized businesses in a variety of industries that rely on technology to operate efficiently.",
  },
];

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
    <div className="rounded-2xl bg-secondary/50 border border-secondary/40">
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
        {items.map((item, idx) => (
          <FAQRow key={item.question} item={item} idx={idx} openIndex={openIndex} setOpenIndex={setOpenIndex} />
        ))}
      </div>
    </section>
  );
}
