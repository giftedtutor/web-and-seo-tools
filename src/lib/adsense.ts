import { siteConfig } from "./site-config";

export function isAdSenseConfigured(): boolean {
  const clientId = siteConfig.adsense.clientId;
  return Boolean(clientId && !clientId.includes("XXXX"));
}

export function getPublisherIdForAdsTxt(): string {
  const clientId = siteConfig.adsense.clientId;
  if (clientId.startsWith("ca-pub-")) {
    return clientId.replace("ca-pub-", "pub-");
  }
  return clientId.replace("ca-pub-", "pub-");
}

export const adSlots = {
  horizontal:
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL || "",
  inArticle:
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE || "",
  sidebar:
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || "",
} as const;

export function isAdSlotConfigured(slot: string): boolean {
  return Boolean(slot && !slot.includes("XXXX"));
}
