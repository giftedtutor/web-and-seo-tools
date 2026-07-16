export const CONSENT_KEY = "cookie-consent";

export type ConsentStatus = "accepted" | "declined" | null;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function getConsentStatus(): ConsentStatus {
  if (typeof window === "undefined") return null;
  const value = localStorage.getItem(CONSENT_KEY);
  if (value === "accepted" || value === "declined") return value;
  return null;
}

export function updateGoogleConsent(granted: boolean) {
  if (typeof window === "undefined" || !window.gtag) return;

  window.gtag("consent", "update", {
    ad_storage: granted ? "granted" : "denied",
    ad_user_data: granted ? "granted" : "denied",
    ad_personalization: granted ? "granted" : "denied",
    analytics_storage: granted ? "granted" : "denied",
  });
}

export function setConsentStatus(status: "accepted" | "declined") {
  localStorage.setItem(CONSENT_KEY, status);
  updateGoogleConsent(status === "accepted");
  window.dispatchEvent(new Event("cookie-consent-change"));
}

export function hasAdConsent(): boolean {
  return getConsentStatus() === "accepted";
}
