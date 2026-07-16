import { NextResponse } from "next/server";
import { getPublisherIdForAdsTxt, isAdSenseConfigured } from "@/lib/adsense";

export async function GET() {
  if (!isAdSenseConfigured()) {
    return new NextResponse(
      "# Add NEXT_PUBLIC_ADSENSE_CLIENT to .env.local to generate ads.txt\n",
      {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      }
    );
  }

  const publisherId = getPublisherIdForAdsTxt();
  const content = `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
