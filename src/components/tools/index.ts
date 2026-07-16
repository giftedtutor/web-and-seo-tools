import type { ComponentType } from "react";
import { KeywordResearchTool } from "./KeywordResearchTool";
import { MetaTagGeneratorTool } from "./MetaTagGeneratorTool";
import { SitemapGeneratorTool } from "./SitemapGeneratorTool";
import { RobotsTxtGeneratorTool } from "./RobotsTxtGeneratorTool";
import { SchemaGeneratorTool } from "./SchemaGeneratorTool";
import { OpenGraphGeneratorTool } from "./OpenGraphGeneratorTool";
import { WebsiteScreenshotTool } from "./WebsiteScreenshotTool";
import { BrokenLinkCheckerTool } from "./BrokenLinkCheckerTool";
import { DomainAgeCheckerTool } from "./DomainAgeCheckerTool";
import { WordCounterTool } from "./WordCounterTool";
import { UrlEncoderTool } from "./UrlEncoderTool";
import { HeadingAnalyzerTool } from "./HeadingAnalyzerTool";

export const toolComponents: Record<string, ComponentType> = {
  "keyword-research": KeywordResearchTool,
  "meta-tag-generator": MetaTagGeneratorTool,
  "sitemap-generator": SitemapGeneratorTool,
  "robots-txt-generator": RobotsTxtGeneratorTool,
  "schema-generator": SchemaGeneratorTool,
  "open-graph-generator": OpenGraphGeneratorTool,
  "website-screenshot": WebsiteScreenshotTool,
  "broken-link-checker": BrokenLinkCheckerTool,
  "domain-age-checker": DomainAgeCheckerTool,
  "word-counter": WordCounterTool,
  "url-encoder": UrlEncoderTool,
  "heading-analyzer": HeadingAnalyzerTool,
};
