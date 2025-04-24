"use client";
import { useEffect } from "react";

export default function Form() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    script.setAttribute("data-elfsight-app-lazy", "true");
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="max-w-md w-full mx-auto scale-75">
      <div
        className="elfsight-app-b1af422f-f8fb-48ff-a991-173d05be1619"
        data-elfsight-app-lazy
      ></div>
    </div>
  );
}
