import Script from "next/script";
import { isAdSenseConfigured } from "@/lib/adsense";
import { siteConfig } from "@/lib/site-config";

export function AdSenseScript() {
  if (!isAdSenseConfigured()) return null;

  return (
    <Script
      id="adsense-init"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsense.clientId}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
