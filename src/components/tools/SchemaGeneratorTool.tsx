"use client";

import { useMemo, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { CodeOutput } from "@/components/ui/CopyButton";

type SchemaType =
  | "Organization"
  | "Article"
  | "Product"
  | "LocalBusiness"
  | "FAQPage"
  | "WebPage";

export function SchemaGeneratorTool() {
  const [type, setType] = useState<SchemaType>("Organization");
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [extra, setExtra] = useState("");

  const output = useMemo(() => {
    if (!name.trim()) return "";

    let schema: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": type,
      name,
    };

    if (url) schema.url = url;
    if (description) schema.description = description;
    if (image) schema.image = image;

    switch (type) {
      case "Organization":
        schema = {
          ...schema,
          "@type": "Organization",
          logo: image || undefined,
        };
        break;
      case "Article":
        schema = {
          ...schema,
          "@type": "Article",
          headline: name,
          author: { "@type": "Person", name: extra || "Author Name" },
          datePublished: new Date().toISOString().split("T")[0],
          publisher: {
            "@type": "Organization",
            name: name,
            logo: image ? { "@type": "ImageObject", url: image } : undefined,
          },
        };
        break;
      case "Product":
        schema = {
          ...schema,
          "@type": "Product",
          offers: {
            "@type": "Offer",
            price: extra || "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
        };
        break;
      case "LocalBusiness":
        schema = {
          ...schema,
          "@type": "LocalBusiness",
          address: {
            "@type": "PostalAddress",
            streetAddress: extra || "123 Main St",
            addressLocality: "City",
            addressCountry: "US",
          },
          telephone: "+1-000-000-0000",
        };
        break;
      case "FAQPage":
        try {
          const faqs = extra
            ? JSON.parse(extra)
            : [
                {
                  question: "What is this?",
                  answer: "A sample FAQ answer.",
                },
              ];
          schema = {
            ...schema,
            "@type": "FAQPage",
            mainEntity: (faqs as { question: string; answer: string }[]).map(
              (faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })
            ),
          };
        } catch {
          schema = {
            ...schema,
            "@type": "FAQPage",
            mainEntity: [],
          };
        }
        break;
      case "WebPage":
        schema = { ...schema, "@type": "WebPage" };
        break;
    }

    return `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`;
  }, [type, name, url, description, image, extra]);

  const extraLabel =
    type === "Article"
      ? "Author Name"
      : type === "Product"
        ? "Price (USD)"
        : type === "LocalBusiness"
          ? "Street Address"
          : type === "FAQPage"
            ? 'FAQ JSON: [{"question":"...","answer":"..."}]'
            : "Additional Info (optional)";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Schema Details</CardTitle>
          <CardDescription>
            Generate JSON-LD structured data for rich search results.
          </CardDescription>
        </CardHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="type">Schema Type</Label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value as SchemaType)}
              className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm"
            >
              <option value="Organization">Organization</option>
              <option value="Article">Article</option>
              <option value="Product">Product</option>
              <option value="LocalBusiness">Local Business</option>
              <option value="FAQPage">FAQ Page</option>
              <option value="WebPage">Web Page</option>
            </select>
          </div>
          <div>
            <Label htmlFor="name" required>
              Name / Headline
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your brand or page title"
            />
          </div>
          <div>
            <Label htmlFor="url">URL</Label>
            <Input
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
            />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="image">Image / Logo URL</Label>
            <Input
              id="image"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>
          <div>
            <Label htmlFor="extra">{extraLabel}</Label>
            <Textarea
              id="extra"
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              rows={type === "FAQPage" ? 5 : 2}
            />
          </div>
        </div>
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">JSON-LD Output</h2>
        <CodeOutput code={output} language="json" />
      </div>
    </div>
  );
}
