import {
  Search,
  Tags,
  Map,
  Bot,
  Braces,
  Share2,
  Camera,
  Link2Off,
  CalendarClock,
  FileText,
  Link,
  Heading,
  type LucideIcon,
} from "lucide-react";

export type Tool = {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  category: "SEO" | "Web" | "Content";
  keywords: string[];
  featured?: boolean;
};

export const tools: Tool[] = [
  {
    slug: "keyword-research",
    name: "Keyword Research",
    description: "Discover related keywords and search intent ideas for your content.",
    longDescription:
      "Generate keyword ideas from seed terms, analyze search intent, and find long-tail opportunities to improve your content strategy and organic rankings.",
    icon: Search,
    category: "SEO",
    keywords: ["keyword research tool", "keyword ideas", "long tail keywords"],
    featured: true,
  },
  {
    slug: "meta-tag-generator",
    name: "Meta Tag Generator",
    description: "Create optimized title, description, and meta tags for any page.",
    longDescription:
      "Build SEO-friendly HTML meta tags including title, description, robots, and canonical tags with live character counts and best-practice guidance.",
    icon: Tags,
    category: "SEO",
    keywords: ["meta tag generator", "SEO meta tags", "title tag generator"],
    featured: true,
  },
  {
    slug: "sitemap-generator",
    name: "Sitemap Generator",
    description: "Generate XML sitemaps from your URL list instantly.",
    longDescription:
      "Paste your website URLs and instantly generate a valid XML sitemap file ready for Google Search Console submission.",
    icon: Map,
    category: "SEO",
    keywords: ["XML sitemap generator", "sitemap creator", "Google sitemap"],
    featured: true,
  },
  {
    slug: "robots-txt-generator",
    name: "Robots.txt Generator",
    description: "Build a custom robots.txt file with crawl rules.",
    longDescription:
      "Configure user-agent rules, allow/disallow paths, crawl delays, and sitemap references to create a production-ready robots.txt file.",
    icon: Bot,
    category: "SEO",
    keywords: ["robots.txt generator", "crawl rules", "search engine robots"],
    featured: true,
  },
  {
    slug: "schema-generator",
    name: "Schema Generator",
    description: "Create JSON-LD structured data for rich search results.",
    longDescription:
      "Generate valid JSON-LD schema markup for Organization, Article, Product, Local Business, FAQ, and WebPage types to enhance your SERP appearance.",
    icon: Braces,
    category: "SEO",
    keywords: ["schema markup generator", "JSON-LD", "structured data"],
    featured: true,
  },
  {
    slug: "open-graph-generator",
    name: "Open Graph Generator",
    description: "Generate Open Graph and Twitter Card meta tags.",
    longDescription:
      "Create complete Open Graph and Twitter Card meta tags for beautiful social media previews on Facebook, LinkedIn, X, and more.",
    icon: Share2,
    category: "SEO",
    keywords: ["Open Graph generator", "OG tags", "Twitter Card generator"],
    featured: true,
  },
  {
    slug: "website-screenshot",
    name: "Website Screenshot",
    description: "Capture a preview screenshot of any public website.",
    longDescription:
      "Enter any public URL to generate a website screenshot preview — useful for audits, presentations, and competitor analysis.",
    icon: Camera,
    category: "Web",
    keywords: ["website screenshot", "URL screenshot", "web page capture"],
    featured: true,
  },
  {
    slug: "broken-link-checker",
    name: "Broken Link Checker",
    description: "Scan a webpage and find broken or unreachable links.",
    longDescription:
      "Analyze any webpage to detect broken links, HTTP errors, and redirect chains that could harm user experience and SEO performance.",
    icon: Link2Off,
    category: "Web",
    keywords: ["broken link checker", "dead link finder", "link audit tool"],
    featured: true,
  },
  {
    slug: "domain-age-checker",
    name: "Domain Age Checker",
    description: "Look up domain registration and estimated age details.",
    longDescription:
      "Check domain registration dates, registrar information, and estimated domain age — a useful trust signal for SEO and due diligence.",
    icon: CalendarClock,
    category: "Web",
    keywords: ["domain age checker", "WHOIS lookup", "domain registration"],
    featured: true,
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    description: "Count words, characters, and reading time for SEO content.",
    longDescription:
      "Analyze your content length with word count, character count, sentence count, and estimated reading time for better SEO writing.",
    icon: FileText,
    category: "Content",
    keywords: ["word counter", "character count", "reading time calculator"],
  },
  {
    slug: "url-encoder",
    name: "URL Encoder / Decoder",
    description: "Encode or decode URLs and query string parameters.",
    longDescription:
      "Safely encode special characters in URLs or decode percent-encoded strings for debugging and SEO-friendly URL management.",
    icon: Link,
    category: "Web",
    keywords: ["URL encoder", "URL decoder", "percent encoding"],
  },
  {
    slug: "heading-analyzer",
    name: "Heading Analyzer",
    description: "Extract and analyze H1–H6 heading structure from any page.",
    longDescription:
      "Fetch any webpage and analyze its heading hierarchy to ensure proper H1 usage and semantic HTML structure for SEO.",
    icon: Heading,
    category: "SEO",
    keywords: ["heading analyzer", "H1 checker", "HTML heading structure"],
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getFeaturedTools(): Tool[] {
  return tools.filter((tool) => tool.featured);
}

export function getToolsByCategory(category: Tool["category"]): Tool[] {
  return tools.filter((tool) => tool.category === category);
}
