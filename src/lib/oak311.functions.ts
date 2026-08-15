// Server function that pulls Oakland 311 encampment reports from the public
<<<<<<< HEAD
// SeeClickFix JSON API. Oakland's OAK 311 system is powered by SeeClickFix.
//
// Bay Evidence uses this feed for aggregate research and trend observation, not
// for person-level tracking. Public output therefore reduces location precision.
=======
// SeeClickFix JSON API. Oakland's OAK 311 system is powered by SeeClickFix,
// so this is the same data users would see filing or viewing reports there.
// Docs: https://help.seeclickfix.com/hc/en-us/articles/205658899-Getting-started-with-the-SeeClickFix-API
//
// Privacy note: SeeClickFix issues include approximate street addresses. Exact
// geolocation (lat/lng) is retained because the API provides it at block-level
// granularity and it is already public on seeclickfix.com. Bay Evidence's use
// is analytical and research-oriented. If encampment locations require
// additional sensitivity treatment, consider generalizing coordinates here.
>>>>>>> origin/main
import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import type { Oak311Report, Oak311Snapshot, Oak311Status } from "@/lib/data/oak311";

<<<<<<< HEAD
const PAGE_SIZE = 100;
const MAX_PAGES = 5;
const MAX_RESPONSE_BYTES = 2_000_000;
const UPSTREAM_TIMEOUT_MS = 8_000;
=======
// Maximum upstream response body size accepted (2 MB). Protects against
// unexpectedly large or malformed upstream responses.
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;

// Per-page request timeout in milliseconds.
const FETCH_TIMEOUT_MS = 10_000;

type SeeClickFixIssue = {
  id: number;
  status: string;
  summary: string;
  description: string | null;
  address: string;
  lat: number | null;
  lng: number | null;
  created_at: string;
  closed_at: string | null;
  updated_at: string;
  html_url: string;
  url: string;
  request_type?: { id: number; title: string } | null;
};
>>>>>>> origin/main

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

<<<<<<< HEAD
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

async function fetchPage(page: number): Promise<SeeClickFixIssue[]> {
=======
/** Sanitize a string from upstream so it is safe to surface in the UI and logs. */
function sanitizeText(raw: string | null | undefined, maxLen = 500): string {
  if (!raw) return "";
  return raw.replace(/[<>"'`]/g, " ").slice(0, maxLen);
}

async function fetchPage(page: number, perPage: number): Promise<SeeClickFixIssue[]> {
>>>>>>> origin/main
  const url = new URL("https://seeclickfix.com/api/v2/issues");
  url.searchParams.set("place_url", "oakland");
  url.searchParams.set("status", "open,acknowledged,closed");
  url.searchParams.set("sort", "created_at");
  url.searchParams.set("sort_direction", "DESC");
  url.searchParams.set("page", String(page));
<<<<<<< HEAD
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
=======
  url.searchParams.set("per_page", String(perPage));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(url.toString(), {
      headers: { accept: "application/json" },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    // Do NOT forward the raw upstream body — it may contain server-internal
    // information. Surface only the HTTP status code.
    throw new Error(`SeeClickFix upstream returned HTTP ${res.status}`);
  }

  // Guard against unexpectedly large responses.
  const contentLength = Number(res.headers.get("content-length") ?? "0");
  if (contentLength > MAX_RESPONSE_BYTES) {
    throw new Error(`SeeClickFix response too large (content-length: ${contentLength})`);
  }

  // Read body with a size cap.
  const buffer = await res.arrayBuffer();
  if (buffer.byteLength > MAX_RESPONSE_BYTES) {
    throw new Error(`SeeClickFix response too large (${buffer.byteLength} bytes)`);
  }

  const text = new TextDecoder().decode(buffer);
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("SeeClickFix returned non-JSON response");
  }

  if (parsed === null || typeof parsed !== "object" || !("issues" in (parsed as object))) {
    // Response shape doesn't match expectations — return empty rather than crash.
    return [];
  }

  const body = parsed as { issues?: unknown };
  if (!Array.isArray(body.issues)) return [];
  // Validate individual issue shapes loosely — accept partial data.
  return body.issues.filter(
    (i): i is SeeClickFixIssue =>
      i !== null && typeof i === "object" && typeof (i as SeeClickFixIssue).id === "number",
  );
>>>>>>> origin/main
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
<<<<<<< HEAD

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
        url: issue.html_url,
=======
      const reports: Oak311Report[] = filtered.map((i) => ({
        id: i.id,
        status: normalizeStatus(i.status),
        requestType: sanitizeText(i.request_type?.title, 200) || "Unknown",
        summary: sanitizeText(i.summary, 500),
        address: sanitizeText(i.address, 300),
        lat: typeof i.lat === "number" && isFinite(i.lat) ? i.lat : null,
        lng: typeof i.lng === "number" && isFinite(i.lng) ? i.lng : null,
        openedAt: i.created_at,
        closedAt: i.closed_at,
        updatedAt: i.updated_at,
        url: typeof i.html_url === "string" && i.html_url.startsWith("https://") ? i.html_url : "",
>>>>>>> origin/main
      }));

      return { reports, fetchedAt: new Date().toISOString(), source };
<<<<<<< HEAD
    } catch (error) {
      console.error("OAK 311 upstream fetch failed", error);
=======
    } catch (err) {
      // Log the full error server-side for debugging, but surface only a
      // sanitized, non-identifying message to the client.
      console.error("[oak311] fetch error:", err);
      const message =
        err instanceof Error && /^SeeClickFix/.test(err.message)
          ? err.message
          : "Unable to retrieve Oakland 311 data at this time. The upstream service may be temporarily unavailable.";
>>>>>>> origin/main
      return {
        reports: [],
        fetchedAt: new Date().toISOString(),
        source,
        error: "The live OAK 311 feed is temporarily unavailable. Retry after the cache window.",
      };
    }
  },
);
