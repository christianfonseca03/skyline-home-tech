"use client";

import { useEffect } from "react";

// Declare Elfsight global type
declare global {
  interface Window {
    Elfsight?: {
      init: () => void;
    };
  }
}

export default function InstagramFeed() {
  useEffect(() => {
    // Check if script already exists
    const existingScript = document.querySelector(
      'script[src="https://elfsightcdn.com/platform.js"]'
    );

    if (!existingScript) {
      // Load Elfsight script
      const script = document.createElement("script");
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.head.appendChild(script);
    }

    // Force Elfsight to reinitialize after a delay
    const timer = setTimeout(() => {
      if (window.Elfsight) {
        window.Elfsight.init();
      }
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="instagram-feed-container w-full h-full min-h-[600px] flex items-center justify-center">
      <div
        className="elfsight-app-cd9ac894-6900-47ef-b252-19713bbce34b w-full h-full"
        data-elfsight-app-lazy
        style={{
          minHeight: "600px",
          width: "100%",
          maxWidth: "400px",
        }}
      />
    </div>
  );
}
