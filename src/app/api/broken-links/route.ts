import { NextRequest, NextResponse } from "next/server";

type LinkResult = {
  url: string;
  status: number | string;
  ok: boolean;
  error?: string;
};

async function checkLink(url: string): Promise<LinkResult> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, {
      method: "HEAD",
      signal: controller.signal,
      redirect: "follow",
      headers: { "User-Agent": "CS-Web-SEO-Tools-LinkChecker/1.0" },
    });

    clearTimeout(timeout);

    return {
      url,
      status: response.status,
      ok: response.status >= 200 && response.status < 400,
    };
  } catch {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const response = await fetch(url, {
        method: "GET",
        signal: controller.signal,
        redirect: "follow",
        headers: { "User-Agent": "CS-Web-SEO-Tools-LinkChecker/1.0" },
      });

      clearTimeout(timeout);

      return {
        url,
        status: response.status,
        ok: response.status >= 200 && response.status < 400,
      };
    } catch (err) {
      return {
        url,
        status: "Error",
        ok: false,
        error: err instanceof Error ? err.message : "Request failed",
      };
    }
  }
}

function extractLinks(html: string, baseUrl: string): string[] {
  const links = new Set<string>();
  const hrefRegex = /href=["']([^"']+)["']/gi;
  let match;

  while ((match = hrefRegex.exec(html)) !== null) {
    try {
      const href = match[1];
      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        continue;
      }
      const absolute = new URL(href, baseUrl).href;
      links.add(absolute);
    } catch {
      // skip invalid URLs
    }
  }

  return Array.from(links).slice(0, 30);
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
      headers: { "User-Agent": "CS-Web-SEO-Tools-LinkChecker/1.0" },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch page: HTTP ${response.status}` },
        { status: 400 }
      );
    }

    const html = await response.text();
    const linkUrls = extractLinks(html, parsedUrl.href);

    const results = await Promise.all(linkUrls.map((link) => checkLink(link)));

    return NextResponse.json({
      pageUrl: parsedUrl.href,
      links: results,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to check links" },
      { status: 500 }
    );
  }
}
