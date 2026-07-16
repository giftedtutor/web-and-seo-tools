"use client";

import { useState } from "react";
import { Loader2, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { normalizeUrl } from "@/lib/utils";

type LinkResult = {
  url: string;
  status: number | string;
  ok: boolean;
  error?: string;
};

export function BrokenLinkCheckerTool() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<LinkResult[]>([]);
  const [pageUrl, setPageUrl] = useState("");
  const [error, setError] = useState("");

  async function checkLinks() {
    const normalized = normalizeUrl(url);
    if (!normalized) return;

    setLoading(true);
    setError("");
    setResults([]);

    try {
      const res = await fetch("/api/broken-links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: normalized }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to check links");
      }

      setPageUrl(data.pageUrl);
      setResults(data.links);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const broken = results.filter((r) => !r.ok);
  const working = results.filter((r) => r.ok);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Page URL</CardTitle>
          <CardDescription>
            Scan a webpage to find broken or unreachable links.
          </CardDescription>
        </CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <Label htmlFor="check-url">URL</Label>
            <Input
              id="check-url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              onKeyDown={(e) => e.key === "Enter" && checkLinks()}
            />
          </div>
          <div className="flex items-end">
            <Button onClick={checkLinks} disabled={!url.trim() || loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Scanning...
                </>
              ) : (
                "Check Links"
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

      {results.length > 0 && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="!p-4">
              <p className="text-sm text-slate-500">Total Links</p>
              <p className="text-2xl font-bold text-slate-900">{results.length}</p>
            </Card>
            <Card className="!p-4">
              <p className="text-sm text-slate-500">Working</p>
              <p className="text-2xl font-bold text-emerald-600">{working.length}</p>
            </Card>
            <Card className="!p-4">
              <p className="text-sm text-slate-500">Broken</p>
              <p className="text-2xl font-bold text-red-600">{broken.length}</p>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Link Results for {pageUrl}</CardTitle>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="pb-3 pr-4 font-medium">Status</th>
                    <th className="pb-3 pr-4 font-medium">URL</th>
                    <th className="pb-3 font-medium">Code</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((link) => (
                    <tr key={link.url} className="border-b border-slate-100">
                      <td className="py-3 pr-4">
                        {link.ok ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500" />
                        )}
                      </td>
                      <td className="max-w-md truncate py-3 pr-4 text-slate-700">
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-indigo-600"
                        >
                          {link.url}
                        </a>
                        {link.error && (
                          <p className="mt-0.5 flex items-center gap-1 text-xs text-red-500">
                            <AlertCircle className="h-3 w-3" />
                            {link.error}
                          </p>
                        )}
                      </td>
                      <td className="py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            link.ok
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {link.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
