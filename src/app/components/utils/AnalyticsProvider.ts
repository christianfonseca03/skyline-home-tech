"use client";

import { useEffect } from "react";
// @ts-ignore
import TagManager from "react-gtm-module";

declare global {
  interface Window {
    dataLayer: Record<string, any>[];
    gtag: (...args: any[]) => void;
  }
}

const AnalyticsProvider = () => {
  useEffect(() => {
    const tagManagerArgs = {
      gtmId: "GT-55BRDJV8",
    };
    TagManager.initialize(tagManagerArgs);

    const handleGtag = () => {
      const script = document.createElement("script");
      script.src = `https://www.googletagmanager.com/gtag/js?id=G-3K5LH64WP3`;
      script.async = true;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function (...args) {
        window.dataLayer.push(args);
      };
      window.gtag("js", new Date());
      window.gtag("config", "G-3K5LH64WP3");
    };

    handleGtag();
  }, []);

  return null;
};

export default AnalyticsProvider;
