"use client";

import { useMemo, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { Input } from "@/components/ui/Input";
import { CodeOutput } from "@/components/ui/CopyButton";

export function SitemapGeneratorTool() {
  const [urls, setUrls] = useState("");
  const [changefreq, setChangefreq] = useState("weekly");
  const [priority, setPriority] = useState("0.8");

  const output = useMemo(() => {
    const urlList = urls
      .split("\n")
      .map((u) => u.trim())
      .filter(Boolean);

    if (urlList.length === 0) return "";

    const today = new Date().toISOString().split("T")[0];

    const entries = urlList
      .map(
        (url) => `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
      )
      .join("\n");

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;
  }, [urls, changefreq, priority]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>URL List</CardTitle>
          <CardDescription>Enter one URL per line (include https://).</CardDescription>
        </CardHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="urls">URLs</Label>
            <Textarea
              id="urls"
              rows={10}
              value={urls}
              onChange={(e) => setUrls(e.target.value)}
              placeholder={"https://example.com/\nhttps://example.com/about\nhttps://example.com/contact"}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="changefreq">Change Frequency</Label>
              <select
                id="changefreq"
                value={changefreq}
                onChange={(e) => setChangefreq(e.target.value)}
                className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm"
              >
                <option value="always">always</option>
                <option value="hourly">hourly</option>
                <option value="daily">daily</option>
                <option value="weekly">weekly</option>
                <option value="monthly">monthly</option>
                <option value="yearly">yearly</option>
                <option value="never">never</option>
              </select>
            </div>
            <div>
              <Label htmlFor="priority">Priority</Label>
              <Input
                id="priority"
                type="number"
                min="0"
                max="1"
                step="0.1"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              />
            </div>
          </div>
        </div>
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">XML Sitemap</h2>
        <CodeOutput code={output} language="xml" />
      </div>
    </div>
  );
}

function escapeXml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
