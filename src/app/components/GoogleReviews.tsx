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
      <h3 className="text-3xl font-extralight mb-6">Feedbacks</h3>
      <div
        className="elfsight-app-f62fcef6-ce3a-4852-ba49-9716c5f31f5d"
        data-elfsight-app-lazy
      ></div>
    </section>
  );
}
