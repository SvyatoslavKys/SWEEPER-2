declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type ContactMethod = "phone" | "telegram" | "email" | "contact_modal";

export function trackContact(method: ContactMethod) {
  if (typeof window === "undefined" || !window.gtag) return;

  window.gtag("event", "contact_intent", {
    contact_method: method,
  });

  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const conversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;

  if (method !== "contact_modal" && adsId && conversionLabel) {
    window.gtag("event", "conversion", {
      send_to: `${adsId}/${conversionLabel}`,
    });
  }
}
