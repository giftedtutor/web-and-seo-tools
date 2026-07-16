"use client";

import { useEffect, useState } from "react";
import { Download, ExternalLink, Loader2 } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { normalizeUrl } from "@/lib/utils";

export function WebsiteScreenshotTool() {
  const [url, setUrl] = useState("");
  const [inputUrl, setInputUrl] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  async function capture() {
    const normalized = normalizeUrl(url);
    if (!normalized) return;

    setLoading(true);
    setImageLoading(true);
    setError("");
    if (previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl("");
    setInputUrl(normalized);

    try {
      const imageApiUrl = `/api/screenshot/image?url=${encodeURIComponent(normalized)}&t=${Date.now()}`;
      const res = await fetch(imageApiUrl);

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to capture screenshot");
      }

      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      setPreviewUrl(objectUrl);
    } catch (err) {
      setImageLoading(false);
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleImageLoad() {
    setImageLoading(false);
  }

  function handleImageError() {
    setImageLoading(false);
    setError("Failed to load screenshot preview. Please try again.");
    setPreviewUrl("");
  }

  function getDownloadFilename() {
    try {
      const hostname = new URL(inputUrl).hostname.replace(/^www\./, "");
      return `screenshot-${hostname}.jpg`;
    } catch {
      return "website-screenshot.jpg";
    }
  }

  function downloadScreenshot() {
    if (!previewUrl) return;

    const link = document.createElement("a");
    link.href = previewUrl;
    link.download = getDownloadFilename();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Website URL</CardTitle>
          <CardDescription>
            Enter a public URL to generate a website screenshot preview.
          </CardDescription>
        </CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <Label htmlFor="screenshot-url">URL</Label>
            <Input
              id="screenshot-url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              onKeyDown={(e) => e.key === "Enter" && capture()}
            />
          </div>
          <div className="flex items-end">
            <Button onClick={capture} disabled={!url.trim() || loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Capturing...
                </>
              ) : (
                "Capture Screenshot"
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

      {(previewUrl || loading) && (
        <Card>
          <CardHeader>
            <CardTitle>Screenshot Preview</CardTitle>
            {loading && (
              <CardDescription>
                Generating screenshot — this may take up to 30 seconds...
              </CardDescription>
            )}
          </CardHeader>
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            {(loading || imageLoading) && (
              <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 p-8">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                <p className="text-sm font-medium text-slate-600">
                  Generating screenshot preview...
                </p>
              </div>
            )}
            {previewUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt={`Screenshot of ${inputUrl}`}
                className={`w-full ${imageLoading ? "hidden" : "block"}`}
                onLoad={handleImageLoad}
                onError={handleImageError}
              />
            )}
          </div>
          {previewUrl && !imageLoading && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button variant="default" size="sm" onClick={downloadScreenshot}>
                <Download className="h-4 w-4" />
                Download Screenshot
              </Button>
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                <ExternalLink className="h-4 w-4" />
                Open full image
              </a>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
