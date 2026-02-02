"use client";
import { useEffect, useRef } from "react";

export default function Form() {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    script.setAttribute("data-elfsight-app-lazy", "true");

    script.onload = () => {
      // O script foi carregado, o widget deve aparecer em breve
      console.log("Elfsight script loaded successfully");
    };

    script.onerror = () => {
      console.error("Failed to load Elfsight script");
    };

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="w-full mx-auto overflow-hidden">
      <div
        ref={widgetRef}
        className="elfsight-app-b1af422f-f8fb-48ff-a991-173d05be1619"
        data-elfsight-app-lazy
      ></div>
    </div>
  );
}
