// Server function that pulls Oakland 311 encampment reports from the public
// SeeClickFix JSON API. Oakland's OAK 311 system is powered by SeeClickFix,
// so this is the same data users would see filing or viewing reports there.
// Docs: https://help.seeclickfix.com/hc/en-us/articles/205658899-Getting-started-with-the-SeeClickFix-API
//
// Privacy note: SeeClickFix issues include approximate street addresses. Exact
// geolocation (lat/lng) is retained because the API provides it at block-level
// granularity and it is already public on seeclickfix.com. Bay Evidence's use
// is analytical and research-oriented. If encampment locations require
// additional sensitivity treatment, consider generalizing coordinates here.
import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import type { Oak311Report, Oak311Snapshot, Oak311Status } from "@/lib/data/oak311";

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

function normalizeStatus(s: string): Oak311Status {
  const v = s.toLowerCase();
  if (v === "open") return "open";
  if (v === "acknowledged") return "acknowledged";
  if (v === "closed") return "closed";
  if (v === "archived") return "archived";
  return "open";
}

/** Sanitize a string from upstream so it is safe to surface in the UI and logs. */
function sanitizeText(raw: string | null | undefined, maxLen = 500): string {
  if (!raw) return "";
  return raw.replace(/[<>"'`]/g, " ").slice(0, maxLen);
}

async function fetchPage(page: number, perPage: number): Promise<SeeClickFixIssue[]> {
  const url = new URL("https://seeclickfix.com/api/v2/issues");
  url.searchParams.set("place_url", "oakland");
  url.searchParams.set("status", "open,acknowledged,closed");
  url.searchParams.set("sort", "created_at");
  url.searchParams.set("sort_direction", "DESC");
  url.searchParams.set("page", String(page));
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
}

export const getOak311Encampments = createServerFn({ method: "GET" }).handler(
  async (): Promise<Oak311Snapshot> => {
    // Cache the response for 15 minutes at the edge. Reports don't move faster
    // than that in a useful way for a research page.
    setResponseHeader(
      "cache-control",
      "public, max-age=0, s-maxage=900, stale-while-revalidate=3600",
    );

    const source = {
      name: "SeeClickFix / OAK 311 (City of Oakland)",
      url: "https://seeclickfix.com/oakland",
    };

    try {
      // Pull the most recent ~500 Oakland issues and keep encampment-related ones.
      // request_type.title varies ("Illegal Encampment", "Encampment", etc.), so
      // we filter by substring rather than by request_type id (which drifts).
      const raw: SeeClickFixIssue[] = [];
      for (let page = 1; page <= 5; page++) {
        const items = await fetchPage(page, 100);
        raw.push(...items);
        if (items.length < 100) break;
      }
      const filtered = raw.filter((i) => {
        const t = i.request_type?.title ?? "";
        return /encampment/i.test(t) || /encampment/i.test(i.summary ?? "");
      });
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
      }));
      return { reports, fetchedAt: new Date().toISOString(), source };
    } catch (err) {
      // Log the full error server-side for debugging, but surface only a
      // sanitized, non-identifying message to the client.
      console.error("[oak311] fetch error:", err);
      const message =
        err instanceof Error && /^SeeClickFix/.test(err.message)
          ? err.message
          : "Unable to retrieve Oakland 311 data at this time. The upstream service may be temporarily unavailable.";
      return {
        reports: [],
        fetchedAt: new Date().toISOString(),
        source,
        error: message,
      };
    }
  },
);
