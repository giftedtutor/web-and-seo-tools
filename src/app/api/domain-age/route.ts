import { NextRequest, NextResponse } from "next/server";

function parseRdapDate(dateStr: string | undefined): string | null {
  if (!dateStr) return null;
  return dateStr.split("T")[0];
}

function calculateAge(createdDate: string | null): {
  ageYears: number | null;
  ageDays: number | null;
} {
  if (!createdDate) return { ageYears: null, ageDays: null };

  const created = new Date(createdDate);
  const now = new Date();
  const diffMs = now.getTime() - created.getTime();
  const ageDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const ageYears = Math.floor(ageDays / 365.25);

  return { ageYears, ageDays };
}

export async function GET(request: NextRequest) {
  const domain = request.nextUrl.searchParams.get("domain");

  if (!domain) {
    return NextResponse.json({ error: "Domain is required" }, { status: 400 });
  }

  const cleanDomain = domain
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .toLowerCase();

  try {
    const response = await fetch(
      `https://rdap.org/domain/${encodeURIComponent(cleanDomain)}`,
      {
        headers: { Accept: "application/rdap+json" },
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: `Domain lookup failed: ${response.statusText}` },
        { status: 404 }
      );
    }

    const data = await response.json();

    let createdDate: string | null = null;
    let updatedDate: string | null = null;
    let expiresDate: string | null = null;
    let registrar: string | null = null;

    if (data.events) {
      for (const event of data.events) {
        if (event.eventAction === "registration") {
          createdDate = parseRdapDate(event.eventDate);
        } else if (event.eventAction === "last changed") {
          updatedDate = parseRdapDate(event.eventDate);
        } else if (event.eventAction === "expiration") {
          expiresDate = parseRdapDate(event.eventDate);
        }
      }
    }

    if (data.entities) {
      for (const entity of data.entities) {
        if (entity.roles?.includes("registrar")) {
          registrar = entity.vcardArray?.[1]?.find(
            (v: string[]) => v[0] === "fn"
          )?.[3] || entity.handle || null;
          break;
        }
      }
    }

    const { ageYears, ageDays } = calculateAge(createdDate);

    return NextResponse.json({
      domain: cleanDomain,
      createdDate,
      updatedDate,
      expiresDate,
      registrar,
      ageYears,
      ageDays,
      status: data.status || [],
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Domain lookup failed" },
      { status: 500 }
    );
  }
}
