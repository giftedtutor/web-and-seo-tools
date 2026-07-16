import { NextRequest, NextResponse } from "next/server";

type Heading = {
  level: number;
  text: string;
};

function extractHeadings(html: string): Heading[] {
  const headings: Heading[] = [];
  const regex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match;

  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1], 10);
    const text = match[2]
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (text) {
      headings.push({ level, text });
    }
  }

  return headings;
}

function analyzeIssues(headings: Heading[]): string[] {
  const issues: string[] = [];
  const h1s = headings.filter((h) => h.level === 1);

  if (h1s.length === 0) {
    issues.push("No H1 heading found — every page should have exactly one H1.");
  } else if (h1s.length > 1) {
    issues.push(
      `Multiple H1 headings found (${h1s.length}) — use only one H1 per page.`
    );
  }

  if (headings.length === 0) {
    issues.push("No headings found on this page.");
  }

  let prevLevel = 0;
  for (const heading of headings) {
    if (prevLevel > 0 && heading.level > prevLevel + 1) {
      issues.push(
        `Heading hierarchy skip: H${prevLevel} followed by H${heading.level} ("${heading.text.slice(0, 50)}...").`
      );
    }
    prevLevel = heading.level;
  }

  return issues;
}

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
    }

    const response = await fetch(parsedUrl.href, {
      headers: { "User-Agent": "CS-Web-SEO-Tools-HeadingAnalyzer/1.0" },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch page: HTTP ${response.status}` },
        { status: 400 }
      );
    }

    const html = await response.text();
    const headings = extractHeadings(html);
    const issues = analyzeIssues(headings);

    return NextResponse.json({ headings, issues });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to analyze headings" },
      { status: 500 }
    );
  }
}
