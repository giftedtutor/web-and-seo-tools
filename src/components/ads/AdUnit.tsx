"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { isAdSenseConfigured, isAdSlotConfigured } from "@/lib/adsense";
import { siteConfig } from "@/lib/site-config";
import {
  CONSENT_KEY,
  getConsentStatus,
  updateGoogleConsent,
} from "@/lib/consent";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("cookie-consent-change", onStoreChange);
  return () => window.removeEventListener("cookie-consent-change", onStoreChange);
}

type AdUnitProps = {
  slot: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  className?: string;
  responsive?: boolean;
};

export function AdUnit({
  slot,
  format = "auto",
  className = "",
  responsive = true,
}: AdUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const consent = useSyncExternalStore(
    subscribe,
    () => getConsentStatus(),
    () => null
  );

  const shouldRender =
    isAdSenseConfigured() &&
    isAdSlotConfigured(slot) &&
    consent === "accepted";

  useEffect(() => {
    const status = getConsentStatus();
    if (status === "accepted") {
      updateGoogleConsent(true);
    }
  }, []);

  useEffect(() => {
    if (!shouldRender || pushed.current || !adRef.current) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense script may still be loading
    }
  }, [shouldRender, consent]);

  if (!shouldRender) return null;

  return (
    <ins
      ref={adRef}
      className={`adsbygoogle block ${className}`}
      style={{ display: "block", textAlign: "center" }}
      data-ad-client={siteConfig.adsense.clientId}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive={responsive ? "true" : "false"}
    />
  );
}

export { CONSENT_KEY };
