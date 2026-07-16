"use client";

import { useMemo, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { CodeOutput } from "@/components/ui/CopyButton";

export function MetaTagGeneratorTool() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [author, setAuthor] = useState("");
  const [canonical, setCanonical] = useState("");
  const [robots, setRobots] = useState("index, follow");

  const output = useMemo(() => {
    const lines: string[] = [];
    if (title) lines.push(`<title>${escapeHtml(title)}</title>`);
    if (description)
      lines.push(
        `<meta name="description" content="${escapeAttr(description)}" />`
      );
    if (keywords)
      lines.push(`<meta name="keywords" content="${escapeAttr(keywords)}" />`);
    if (author)
      lines.push(`<meta name="author" content="${escapeAttr(author)}" />`);
    lines.push(`<meta name="robots" content="${escapeAttr(robots)}" />`);
    if (canonical)
      lines.push(`<link rel="canonical" href="${escapeAttr(canonical)}" />`);
    lines.push(`<meta name="viewport" content="width=device-width, initial-scale=1" />`);
    lines.push(`<meta charset="UTF-8" />`);
    return lines.join("\n");
  }, [title, description, keywords, author, canonical, robots]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Page Details</CardTitle>
          <CardDescription>
            Title: 50–60 chars · Description: 150–160 chars recommended.
          </CardDescription>
        </CardHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="title">Title Tag</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Your Page Title"
            />
            <p className="mt-1 text-xs text-slate-400">{title.length} characters</p>
          </div>
          <div>
            <Label htmlFor="description">Meta Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Compelling description for search results..."
            />
            <p className="mt-1 text-xs text-slate-400">
              {description.length} characters
            </p>
          </div>
          <div>
            <Label htmlFor="keywords">Keywords (comma-separated)</Label>
            <Input
              id="keywords"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="seo, meta tags, generator"
            />
          </div>
          <div>
            <Label htmlFor="author">Author</Label>
            <Input
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your Name or Brand"
            />
          </div>
          <div>
            <Label htmlFor="canonical">Canonical URL</Label>
            <Input
              id="canonical"
              value={canonical}
              onChange={(e) => setCanonical(e.target.value)}
              placeholder="https://example.com/page"
            />
          </div>
          <div>
            <Label htmlFor="robots">Robots Directive</Label>
            <Input
              id="robots"
              value={robots}
              onChange={(e) => setRobots(e.target.value)}
            />
          </div>
        </div>
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Generated Meta Tags</h2>
        <CodeOutput code={output} />
      </div>
    </div>
  );
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(text: string) {
  return text.replace(/"/g, "&quot;").replace(/&/g, "&amp;");
}
