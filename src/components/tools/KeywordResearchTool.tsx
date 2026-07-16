"use client";

import { useMemo, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";

const modifiers = [
  "best",
  "top",
  "free",
  "online",
  "how to",
  "guide",
  "tips",
  "vs",
  "review",
  "2026",
  "near me",
  "for beginners",
  "examples",
  "tools",
  "software",
];

const suffixes = [
  "tool",
  "guide",
  "tutorial",
  "checklist",
  "strategy",
  "ideas",
  "template",
  "examples",
  "meaning",
  "benefits",
];

function estimateVolume(keyword: string): { volume: string; difficulty: string } {
  const words = keyword.split(" ").length;
  const length = keyword.length;
  let volume = "Medium";
  let difficulty = "Medium";

  if (words === 1 && length < 8) {
    volume = "High";
    difficulty = "Hard";
  } else if (words >= 3) {
    volume = "Low";
    difficulty = "Easy";
  } else if (words === 2) {
    volume = "Medium";
    difficulty = "Medium";
  }

  return { volume, difficulty };
}

export function KeywordResearchTool() {
  const [seed, setSeed] = useState("");
  const [generated, setGenerated] = useState(false);

  const keywords = useMemo(() => {
    if (!seed.trim() || !generated) return [];

    const base = seed.trim().toLowerCase();
    const results = new Set<string>();

    modifiers.forEach((mod) => results.add(`${mod} ${base}`));
    suffixes.forEach((suffix) => results.add(`${base} ${suffix}`));
    modifiers.slice(0, 6).forEach((mod) =>
      suffixes.slice(0, 4).forEach((suffix) =>
        results.add(`${mod} ${base} ${suffix}`)
      )
    );

    return Array.from(results)
      .slice(0, 40)
      .map((keyword) => ({
        keyword,
        ...estimateVolume(keyword),
        intent:
          keyword.startsWith("how to") || keyword.includes("guide")
            ? "Informational"
            : keyword.includes("vs") || keyword.includes("review")
              ? "Commercial"
              : keyword.includes("near me")
                ? "Local"
                : "Informational",
      }));
  }, [seed, generated]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Seed Keyword</CardTitle>
          <CardDescription>
            Enter a topic or seed keyword to generate related keyword ideas.
          </CardDescription>
        </CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <Label htmlFor="seed">Keyword</Label>
            <Input
              id="seed"
              placeholder="e.g. SEO tools"
              value={seed}
              onChange={(e) => setSeed(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && setGenerated(true)}
            />
          </div>
          <div className="flex items-end">
            <Button onClick={() => setGenerated(true)} disabled={!seed.trim()}>
              Generate Ideas
            </Button>
          </div>
        </div>
      </Card>

      {keywords.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Keyword Ideas ({keywords.length})</CardTitle>
            <CardDescription>
              Estimated metrics are indicative. Validate with Google Keyword Planner or
              Search Console.
            </CardDescription>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-3 pr-4 font-medium">Keyword</th>
                  <th className="pb-3 pr-4 font-medium">Est. Volume</th>
                  <th className="pb-3 pr-4 font-medium">Difficulty</th>
                  <th className="pb-3 font-medium">Intent</th>
                </tr>
              </thead>
              <tbody>
                {keywords.map((item) => (
                  <tr key={item.keyword} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-900">
                      {item.keyword}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          item.volume === "High"
                            ? "bg-emerald-50 text-emerald-700"
                            : item.volume === "Medium"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.volume}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          item.difficulty === "Hard"
                            ? "bg-red-50 text-red-700"
                            : item.difficulty === "Medium"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {item.difficulty}
                      </span>
                    </td>
                    <td className="py-3 text-slate-600">{item.intent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
