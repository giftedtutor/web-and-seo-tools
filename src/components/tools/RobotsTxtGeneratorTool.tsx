"use client";

import { useMemo, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { CodeOutput } from "@/components/ui/CopyButton";

export function RobotsTxtGeneratorTool() {
  const [userAgent, setUserAgent] = useState("*");
  const [allow, setAllow] = useState("/");
  const [disallow, setDisallow] = useState("/admin/\n/private/");
  const [crawlDelay, setCrawlDelay] = useState("");
  const [sitemap, setSitemap] = useState("https://example.com/sitemap.xml");

  const output = useMemo(() => {
    const lines: string[] = [`User-agent: ${userAgent}`];

    allow
      .split("\n")
      .map((p) => p.trim())
      .filter(Boolean)
      .forEach((path) => lines.push(`Allow: ${path}`));

    disallow
      .split("\n")
      .map((p) => p.trim())
      .filter(Boolean)
      .forEach((path) => lines.push(`Disallow: ${path}`));

    if (crawlDelay) lines.push(`Crawl-delay: ${crawlDelay}`);

    lines.push("");

    if (sitemap.trim()) {
      sitemap
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((url) => lines.push(`Sitemap: ${url}`));
    }

    return lines.join("\n");
  }, [userAgent, allow, disallow, crawlDelay, sitemap]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Crawl Rules</CardTitle>
          <CardDescription>
            Configure how search engine bots should crawl your website.
          </CardDescription>
        </CardHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="userAgent">User-agent</Label>
            <Input
              id="userAgent"
              value={userAgent}
              onChange={(e) => setUserAgent(e.target.value)}
              placeholder="* or Googlebot"
            />
          </div>
          <div>
            <Label htmlFor="allow">Allow Paths (one per line)</Label>
            <Textarea
              id="allow"
              rows={3}
              value={allow}
              onChange={(e) => setAllow(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="disallow">Disallow Paths (one per line)</Label>
            <Textarea
              id="disallow"
              rows={4}
              value={disallow}
              onChange={(e) => setDisallow(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="crawlDelay">Crawl-delay (seconds, optional)</Label>
            <Input
              id="crawlDelay"
              type="number"
              value={crawlDelay}
              onChange={(e) => setCrawlDelay(e.target.value)}
              placeholder="10"
            />
          </div>
          <div>
            <Label htmlFor="sitemap">Sitemap URL(s)</Label>
            <Textarea
              id="sitemap"
              rows={2}
              value={sitemap}
              onChange={(e) => setSitemap(e.target.value)}
            />
          </div>
        </div>
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">robots.txt</h2>
        <CodeOutput code={output} language="text" />
      </div>
    </div>
  );
}
