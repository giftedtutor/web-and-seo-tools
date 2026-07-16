export const siteConfig = {
  name: "WebSEO Tools",
  tagline: "Professional Web & SEO Utilities",
  description:
    "Free professional web and SEO tools for keyword research, meta tags, sitemaps, robots.txt, schema markup, Open Graph, broken link checking, domain age lookup, and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://webseo-tools.com",
  contactEmail: "thecodesplitters@gmail.com",
  author: "WebSEO Tools",
  keywords: [
    "SEO tools",
    "web tools",
    "keyword research",
    "meta tag generator",
    "sitemap generator",
    "robots.txt generator",
    "schema markup generator",
    "Open Graph generator",
    "broken link checker",
    "domain age checker",
    "website screenshot",
    "free SEO utilities",
  ],
  social: {
    twitter: "@webseotools",
  },
  adsense: {
    clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-XXXXXXXXXXXXXXXX",
  },
} as const;
