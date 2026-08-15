// Server function that pulls Oakland 311 encampment reports from the public
// SeeClickFix JSON API. Oakland's OAK 311 system is powered by SeeClickFix.
// Docs: https://help.seeclickfix.com/hc/en-us/articles/205658899-Getting-started-with-the-SeeClickFix-API
//
// Bay Evidence uses this feed for aggregate research and trend observation, not
// for person-level tracking. Public output therefore reduces location precision:
// street addresses are generalized to the corridor/block level and coordinates
// are rounded, even though the upstream API and seeclickfix.com already expose
// finer-grained detail.
import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import type { Oak311Report, Oak311Snapshot, Oak311Status } from "@/lib/data/oak311";

const PAGE_SIZE = 100;
const MAX_PAGES = 5;
// Maximum upstream response body size accepted (2 MB). Protects against
// unexpectedly large or malformed upstream responses.
const MAX_RESPONSE_BYTES = 2_000_000;
const UPSTREAM_TIMEOUT_MS = 8_000;

const SeeClickFixIssueSchema = z.object({
  id: z.number().int().nonnegative(),
  status: z.string().max(80),
  summary: z.string().max(2_000).catch(""),
  description: z.string().max(20_000).nullable().optional(),
  address: z.string().max(500).catch(""),
  lat: z.number().nullable(),
  lng: z.number().nullable(),
  created_at: z.string().min(1).max(100),
  closed_at: z.string().min(1).max(100).nullable(),
  updated_at: z.string().min(1).max(100),
  html_url: z.string().url().max(2_000),
  url: z.string().url().max(2_000),
  request_type: z.object({ id: z.number().int(), title: z.string().max(500) }).nullable().optional(),
});

type SeeClickFixIssue = z.infer<typeof SeeClickFixIssueSchema>;

const SeeClickFixPageSchema = z.object({
  issues: z.array(SeeClickFixIssueSchema).max(PAGE_SIZE).optional().default([]),
});

function normalizeStatus(status: string): Oak311Status {
  const value = status.toLowerCase();
  if (value === "open") return "open";
  if (value === "acknowledged") return "acknowledged";
  if (value === "closed") return "closed";
  if (value === "archived") return "archived";
  return "open";
}

function generalizeAddress(address: string): string {
  const normalized = address.trim();
  if (!normalized) return "Location not supplied";

  // Remove a leading street number/range and apartment or unit suffix. The
  // street or intersection remains useful for corridor research without
  // republishing door-level precision.
  return normalized
    .replace(/^\d+[A-Za-z]?(?:-\d+[A-Za-z]?)?\s+/, "")
    .replace(/\s+(?:Apt|Apartment|Unit|#)\s*[A-Za-z0-9-]+$/i, "")
    .trim() || "Oakland location";
}

function reduceCoordinatePrecision(value: number | null): number | null {
  if (value === null || !Number.isFinite(value)) return null;
  // Three decimal places is roughly neighborhood/corridor scale rather than
  // exact point precision and is sufficient for this research surface.
  return Math.round(value * 1_000) / 1_000;
}

/** Only allow https URLs through to the client; anything else (e.g. a
 * javascript: scheme smuggled in upstream data) is dropped. */
function sanitizeHttpsUrl(value: string): string {
  return value.startsWith("https://") ? value : "";
}

async function fetchPage(page: number): Promise<SeeClickFixIssue[]> {
  const url = new URL("https://seeclickfix.com/api/v2/issues");
  url.searchParams.set("place_url", "oakland");
  url.searchParams.set("status", "open,acknowledged,closed");
  url.searchParams.set("sort", "created_at");
  url.searchParams.set("sort_direction", "DESC");
  url.searchParams.set("page", String(page));
  url.searchParams.set("per_page", String(PAGE_SIZE));

  const response = await fetch(url.toString(), {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });

  if (!response.ok) {
    console.error(`SeeClickFix upstream returned HTTP ${response.status} for page ${page}`);
    throw new Error("UPSTREAM_HTTP_ERROR");
  }

  const declaredLength = Number(response.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_RESPONSE_BYTES) {
    console.error(`SeeClickFix upstream response exceeded declared size limit: ${declaredLength}`);
    throw new Error("UPSTREAM_RESPONSE_TOO_LARGE");
  }

  const text = await response.text();
  if (new TextEncoder().encode(text).byteLength > MAX_RESPONSE_BYTES) {
    console.error(`SeeClickFix upstream response exceeded actual size limit on page ${page}`);
    throw new Error("UPSTREAM_RESPONSE_TOO_LARGE");
  }

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    console.error(`SeeClickFix upstream returned malformed JSON on page ${page}`);
    throw new Error("UPSTREAM_INVALID_JSON");
  }

  const parsed = SeeClickFixPageSchema.safeParse(json);
  if (!parsed.success) {
    console.error("SeeClickFix upstream schema validation failed", parsed.error.issues.slice(0, 5));
    throw new Error("UPSTREAM_SCHEMA_MISMATCH");
  }

  return parsed.data.issues;
}

export const getOak311Encampments = createServerFn({ method: "GET" }).handler(
  async (): Promise<Oak311Snapshot> => {
    setResponseHeader(
      "cache-control",
      "public, max-age=0, s-maxage=900, stale-while-revalidate=3600",
    );

    const source = {
      name: "SeeClickFix / OAK 311 (City of Oakland)",
      url: "https://seeclickfix.com/oakland",
    };

    try {
      const raw: SeeClickFixIssue[] = [];
      for (let page = 1; page <= MAX_PAGES; page += 1) {
        const items = await fetchPage(page);
        raw.push(...items);
        if (items.length < PAGE_SIZE) break;
      }

      const filtered = raw.filter((issue) => {
        const requestType = issue.request_type?.title ?? "";
        return /encampment/i.test(requestType) || /encampment/i.test(issue.summary);
      });

      const reports: Oak311Report[] = filtered.map((issue) => ({
        id: issue.id,
        status: normalizeStatus(issue.status),
        requestType: issue.request_type?.title ?? "Unknown",
        summary: issue.summary,
        address: generalizeAddress(issue.address),
        lat: reduceCoordinatePrecision(issue.lat),
        lng: reduceCoordinatePrecision(issue.lng),
        openedAt: issue.created_at,
        closedAt: issue.closed_at,
        updatedAt: issue.updated_at,
        url: sanitizeHttpsUrl(issue.html_url),
      }));

      return { reports, fetchedAt: new Date().toISOString(), source };
    } catch (error) {
      console.error("OAK 311 upstream fetch failed", error);
      return {
        reports: [],
        fetchedAt: new Date().toISOString(),
        source,
        error: "The live OAK 311 feed is temporarily unavailable. Retry after the cache window.",
      };
    }
  },
);
