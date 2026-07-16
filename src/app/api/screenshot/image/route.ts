import { NextRequest, NextResponse } from "next/server";

const MIN_SCREENSHOT_BYTES = 35_000;
const MAX_ATTEMPTS = 20;
const RETRY_DELAY_MS = 2000;

function buildMshotsUrl(url: string) {
  return `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=800`;
}

async function fetchScreenshotBuffer(url: string): Promise<ArrayBuffer> {
  const mshotsUrl = buildMshotsUrl(url);
  let lastBuffer: ArrayBuffer | null = null;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const response = await fetch(mshotsUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; CS-Web-SEO-Tools/1.0)",
        Accept: "image/*",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      throw new Error(`Screenshot service returned HTTP ${response.status}`);
    }

    const buffer = await response.arrayBuffer();
    lastBuffer = buffer;

    // mshots returns a small placeholder JPEG while the real screenshot generates
    if (buffer.byteLength >= MIN_SCREENSHOT_BYTES) {
      return buffer;
    }

    if (attempt < MAX_ATTEMPTS - 1) {
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    }
  }

  if (lastBuffer) return lastBuffer;

  throw new Error("Screenshot generation timed out. Please try again.");
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 });
  }

  try {
    new URL(url);
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  try {
    const buffer = await fetchScreenshotBuffer(url);

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to capture screenshot",
      },
      { status: 500 }
    );
  }
}
