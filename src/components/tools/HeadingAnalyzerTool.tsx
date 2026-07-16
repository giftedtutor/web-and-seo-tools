"use client";

import { useState } from "react";
import { Loader2, AlertTriangle } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { normalizeUrl } from "@/lib/utils";

type Heading = {
  level: number;
  text: string;
};

export function HeadingAnalyzerTool() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [issues, setIssues] = useState<string[]>([]);
  const [error, setError] = useState("");

  async function analyze() {
    const normalized = normalizeUrl(url);
    if (!normalized) return;

    setLoading(true);
    setError("");
    setHeadings([]);
    setIssues([]);

    try {
      const res = await fetch("/api/analyze-headings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: normalized }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze headings");
      }

      setHeadings(data.headings);
      setIssues(data.issues);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Page URL</CardTitle>
          <CardDescription>
            Analyze H1–H6 heading structure for SEO best practices.
          </CardDescription>
        </CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <Label htmlFor="heading-url">URL</Label>
            <Input
              id="heading-url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              onKeyDown={(e) => e.key === "Enter" && analyze()}
            />
          </div>
          <div className="flex items-end">
            <Button onClick={analyze} disabled={!url.trim() || loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Analyze Headings"
              )}
            </Button>
          </div>
        </div>
        {error && (
          <p className="mt-3 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </Card>

      {issues.length > 0 && (
        <Card className="border-amber-200 bg-amber-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-800">
              <AlertTriangle className="h-5 w-5" />
              SEO Issues Found
            </CardTitle>
          </CardHeader>
          <ul className="list-inside list-disc space-y-1 text-sm text-amber-800">
            {issues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        </Card>
      )}

      {headings.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Heading Structure ({headings.length})</CardTitle>
          </CardHeader>
          <div className="space-y-2">
            {headings.map((heading, i) => (
              <div
                key={`${heading.level}-${i}`}
                className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/50 px-4 py-2.5"
                style={{ paddingLeft: `${(heading.level - 1) * 16 + 16}px` }}
              >
                <span className="shrink-0 rounded-md bg-indigo-100 px-2 py-0.5 text-xs font-bold text-indigo-700">
                  H{heading.level}
                </span>
                <span className="text-sm text-slate-800">{heading.text}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
