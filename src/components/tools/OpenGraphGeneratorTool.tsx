"use client";

import { useMemo, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { CodeOutput } from "@/components/ui/CopyButton";

export function OpenGraphGeneratorTool() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState("");
  const [siteName, setSiteName] = useState("");
  const [type, setType] = useState("website");
  const [twitterHandle, setTwitterHandle] = useState("");

  const output = useMemo(() => {
    const lines: string[] = [];

    if (title) lines.push(`<meta property="og:title" content="${esc(title)}" />`);
    if (description)
      lines.push(`<meta property="og:description" content="${esc(description)}" />`);
    if (url) lines.push(`<meta property="og:url" content="${esc(url)}" />`);
    if (image) lines.push(`<meta property="og:image" content="${esc(image)}" />`);
    if (siteName)
      lines.push(`<meta property="og:site_name" content="${esc(siteName)}" />`);
    lines.push(`<meta property="og:type" content="${esc(type)}" />`);
    lines.push(`<meta property="og:locale" content="en_US" />`);

    lines.push("");
    lines.push(`<!-- Twitter Card -->`);
    lines.push(`<meta name="twitter:card" content="summary_large_image" />`);
    if (title) lines.push(`<meta name="twitter:title" content="${esc(title)}" />`);
    if (description)
      lines.push(`<meta name="twitter:description" content="${esc(description)}" />`);
    if (image) lines.push(`<meta name="twitter:image" content="${esc(image)}" />`);
    if (twitterHandle)
      lines.push(`<meta name="twitter:site" content="${esc(twitterHandle)}" />`);

    return lines.join("\n");
  }, [title, description, url, image, siteName, type, twitterHandle]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Social Preview Details</CardTitle>
          <CardDescription>
            Generate Open Graph and Twitter Card meta tags for social sharing.
          </CardDescription>
        </CardHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="og-title">Title</Label>
            <Input
              id="og-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Page title for social shares"
            />
          </div>
          <div>
            <Label htmlFor="og-desc">Description</Label>
            <Textarea
              id="og-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief, compelling description..."
            />
          </div>
          <div>
            <Label htmlFor="og-url">URL</Label>
            <Input
              id="og-url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/page"
            />
          </div>
          <div>
            <Label htmlFor="og-image">Image URL (1200×630 recommended)</Label>
            <Input
              id="og-image"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://example.com/og-image.jpg"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="og-site">Site Name</Label>
              <Input
                id="og-site"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="Your Site"
              />
            </div>
            <div>
              <Label htmlFor="og-type">OG Type</Label>
              <select
                id="og-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm"
              >
                <option value="website">website</option>
                <option value="article">article</option>
                <option value="product">product</option>
                <option value="profile">profile</option>
              </select>
            </div>
          </div>
          <div>
            <Label htmlFor="twitter">Twitter Handle</Label>
            <Input
              id="twitter"
              value={twitterHandle}
              onChange={(e) => setTwitterHandle(e.target.value)}
              placeholder="@yourhandle"
            />
          </div>
        </div>
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">
          Open Graph & Twitter Tags
        </h2>
        <CodeOutput code={output} />
        {(title || description || image) && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <p className="border-b border-slate-100 px-4 py-2 text-xs font-medium uppercase tracking-wider text-slate-400">
              Preview
            </p>
            {image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image} alt="OG preview" className="aspect-[1.91/1] w-full object-cover" />
            )}
            <div className="p-4">
              {siteName && (
                <p className="text-xs uppercase text-slate-400">{siteName}</p>
              )}
              <p className="mt-1 font-semibold text-slate-900">
                {title || "Page Title"}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {description || "Description preview..."}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function esc(text: string) {
  return text.replace(/"/g, "&quot;").replace(/&/g, "&amp;");
}
