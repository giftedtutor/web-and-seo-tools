export const siteConfig = {
  name: "CS Web SEO Tools",
  tagline: "Professional Web & SEO Utilities",
  description:
    "Free professional web and SEO tools for keyword research, meta tags, sitemaps, robots.txt, schema markup, Open Graph, broken link checking, domain age lookup, and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://free-seo-tools.thecodesplitter.com",
  contactEmail: "thecodesplitters@gmail.com",
  author: "CS Web SEO Tools",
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
    twitter: "@cswebseotools",
  },
  adsense: {
    clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-XXXXXXXXXXXXXXXX",
  },
} as const;
