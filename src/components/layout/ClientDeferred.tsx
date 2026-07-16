"use client";

import dynamic from "next/dynamic";

export const CookieConsent = dynamic(
  () =>
    import("@/components/layout/CookieConsent").then((m) => m.CookieConsent),
  { ssr: false }
);

export const AdSenseScript = dynamic(
  () =>
    import("@/components/ads/AdSenseScript").then((m) => m.AdSenseScript),
  { ssr: false }
);

export const LazyAdPlacement = dynamic(
  () =>
    import("@/components/ads/AdPlacement").then((m) => m.AdPlacement),
  { ssr: false }
);
