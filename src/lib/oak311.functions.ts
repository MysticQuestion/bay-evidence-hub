// Server function that pulls Oakland 311 encampment reports from the public
// SeeClickFix JSON API. Oakland's OAK 311 system is powered by SeeClickFix,
// so this is the same data users would see filing or viewing reports there.
// Docs: https://help.seeclickfix.com/hc/en-us/articles/205658899-Getting-started-with-the-SeeClickFix-API
import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import type { Oak311Report, Oak311Snapshot, Oak311Status } from "@/lib/data/oak311";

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

async function fetchPage(page: number, perPage: number): Promise<SeeClickFixIssue[]> {
  const url = new URL("https://seeclickfix.com/api/v2/issues");
  url.searchParams.set("place_url", "oakland");
  url.searchParams.set("status", "open,acknowledged,closed");
  url.searchParams.set("sort", "created_at");
  url.searchParams.set("sort_direction", "DESC");
  url.searchParams.set("page", String(page));
  url.searchParams.set("per_page", String(perPage));
  const res = await fetch(url.toString(), {
    headers: { accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`SeeClickFix ${res.status}: ${await res.text().catch(() => "")}`);
  }
  const body = (await res.json()) as { issues?: SeeClickFixIssue[] };
  return body.issues ?? [];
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
        requestType: i.request_type?.title ?? "Unknown",
        summary: i.summary ?? "",
        address: i.address ?? "",
        lat: i.lat,
        lng: i.lng,
        openedAt: i.created_at,
        closedAt: i.closed_at,
        updatedAt: i.updated_at,
        url: i.html_url,
      }));
      return { reports, fetchedAt: new Date().toISOString(), source };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return {
        reports: [],
        fetchedAt: new Date().toISOString(),
        source,
        error: message,
      };
    }
  },
);
