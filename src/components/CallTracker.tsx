"use client";

import { useEffect } from "react";

export default function CallTracker() {
  useEffect(() => {
    const handlePhoneClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a[href^="tel:"]');
      if (target) {
        const telHref = target.getAttribute("href") || "";
        const telNumber = telHref.replace("tel:", "").trim();
        const buttonText = target.textContent?.trim() || "Call Now";

        if (typeof window !== "undefined") {
          const w = window as any;
          w.dataLayer = w.dataLayer || [];

          // 1. Google Tag Manager standard click
          w.dataLayer.push({
            event: "gtm.click",
            "gtm.elementText": buttonText,
            "gtm.elementUrl": telHref,
            event_category: "Engagement",
            event_label: "Phone Call Click"
          });

          // 2. Dedicated custom event for GTM & GA4 (supports both naming styles)
          w.dataLayer.push({
            event: "phone_call_click",
            event_category: "Lead",
            event_label: buttonText,
            phone_number: telNumber,
            call_source: window.location.pathname
          });
          w.dataLayer.push({
            event: "Phone Call Click",
            event_category: "Lead",
            event_label: buttonText,
            phone_number: telNumber,
            call_source: window.location.pathname
          });
        }
      }
    };

    document.addEventListener("click", handlePhoneClick, { capture: true });
    return () => {
      document.removeEventListener("click", handlePhoneClick, { capture: true });
    };
  }, []);

  return null;
}
