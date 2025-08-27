"use client";

import { useEffect } from "react";

export default function InstagramFeed() {
  useEffect(() => {
    // Load Elfsight script
    const script = document.createElement("script");
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    document.head.appendChild(script);

    return () => {
      // Cleanup: remove script when component unmounts
      const existingScript = document.querySelector(
        'script[src="https://elfsightcdn.com/platform.js"]'
      );
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className="instagram-feed-container">
      <div
        className="elfsight-app-cd9ac894-6900-47ef-b252-19713bbce34b"
        data-elfsight-app-lazy
      />
    </div>
  );
}
