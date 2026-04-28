"use client";
import { useEffect } from "react";

export default function GoogleReviews() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="flex flex-col items-center justify-center bg-homePageGray-100 py-12">
      <p className="text-accent/90 text-xs tracking-[0.2em] uppercase text-center mb-2">
        Feedbacks
      </p>
      <h3 className="text-3xl mb-6">What Our Customers Say</h3>
      <div
        className="elfsight-app-f62fcef6-ce3a-4852-ba49-9716c5f31f5d"
        data-elfsight-app-lazy
      ></div>
    </section>
  );
}
