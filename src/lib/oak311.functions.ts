// Server function that pulls Oakland 311 encampment service requests from the
// official City of Oakland Open Data Socrata API (dataset quth-gb8e, category
// "HOMELESS EMT", fed by OAK 311 / SeeClickFix).
import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import type { Oak311Report, Oak311Snapshot, Oak311Status } from "@/lib/data/oak311";

const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 10_000;

type SocrataOak311Row = {
  requestid?: string;
  datetimeinit?: string;
  datetimeclosed?: string;
  status?: string;
  description?: string;
  reqcategory?: string;
  probaddress?: string;
  councildistrict?: string;
  zipcode?: string;
  srx?: string;
  sry?: string;
};

function normalizeStatus(rawStatus: string | undefined): Oak311Status {
  const v = (rawStatus ?? "").trim().toUpperCase();
  if (v === "OPEN") return "open";
  if (v === "PENDING" || v === "REFERRED" || v === "WAITING ON CUSTOMER") {
    return "acknowledged";
  }
  if (
    v === "CLOSED" ||
    v === "REQUEST COMPLETE" ||
    v === "GONE ON ARRIVAL" ||
    v === "EVALUATED - NO FURTHER ACTION"
  ) {
    return "closed";
  }
  if (v === "CANCEL" || v === "UNFUNDED") return "archived";
  return "open";
}

function sanitizeText(raw: string | null | undefined, maxLen = 500): string {
  if (!raw) return "";
  return raw.replace(/[<>"'`]/g, " ").slice(0, maxLen);
}

async function fetchOaklandSocrataEncampments(limit = 500): Promise<SocrataOak311Row[]> {
  const url = new URL("https://data.oaklandca.gov/resource/quth-gb8e.json");
  url.searchParams.set("$where", "reqcategory='HOMELESS EMT'");
  url.searchParams.set("$order", "datetimeinit DESC");
  url.searchParams.set("$limit", String(limit));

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
    throw new Error(`Oakland Open Data upstream returned HTTP ${res.status}`);
  }

  const buffer = await res.arrayBuffer();
  if (buffer.byteLength > MAX_RESPONSE_BYTES) {
    throw new Error(`Oakland Open Data response too large (${buffer.byteLength} bytes)`);
  }

  const parsed: unknown = JSON.parse(new TextDecoder().decode(buffer));
  if (!Array.isArray(parsed)) return [];
  return parsed as SocrataOak311Row[];
}

export const getOak311Encampments = createServerFn({ method: "GET" }).handler(
  async (): Promise<Oak311Snapshot> => {
    setResponseHeader(
      "cache-control",
      "public, max-age=0, s-maxage=900, stale-while-revalidate=3600",
    );

    const source = {
      name: "City of Oakland OAK 311 Open Data (data.oaklandca.gov · dataset quth-gb8e)",
      url: "https://data.oaklandca.gov/City-Infrastructure/Service-requests-received-by-the-Oakland-Call-Cent/quth-gb8e",
    };

    try {
      const rows = await fetchOaklandSocrataEncampments(500);
      const reports: Oak311Report[] = rows
        .filter((row) => Boolean(row.requestid && row.datetimeinit))
        .map((row, idx) => {
          const idNum = Number(row.requestid);
          const lat = row.sry ? Number(row.sry) : null;
          const lng = row.srx ? Number(row.srx) : null;
          const openedIso = row.datetimeinit!.endsWith("Z")
            ? row.datetimeinit!
            : `${row.datetimeinit!}Z`;
          const closedIso = row.datetimeclosed
            ? row.datetimeclosed.endsWith("Z")
              ? row.datetimeclosed
              : `${row.datetimeclosed}Z`
            : null;
          const districtSuffix = row.councildistrict ? ` (${row.councildistrict})` : "";
          return {
            id: Number.isFinite(idNum) ? idNum : idx + 1,
            status: normalizeStatus(row.status),
            requestType: sanitizeText(row.reqcategory, 120) || "HOMELESS EMT",
            summary: sanitizeText(
              `${row.description ?? "Homeless Encampment"}${row.status ? ` · ${row.status}` : ""}`,
              300,
            ),
            address: sanitizeText(
              `${row.probaddress ?? "Oakland"}${row.zipcode ? `, ${row.zipcode}` : ""}${districtSuffix}`,
              300,
            ),
            lat: lat !== null && Number.isFinite(lat) ? lat : null,
            lng: lng !== null && Number.isFinite(lng) ? lng : null,
            openedAt: openedIso,
            closedAt: closedIso,
            updatedAt: closedIso ?? openedIso,
            url: "https://data.oaklandca.gov/City-Infrastructure/Service-requests-received-by-the-Oakland-Call-Cent/quth-gb8e",
          };
        });
      return { reports, fetchedAt: new Date().toISOString(), source };
    } catch (err) {
      console.error("[oak311] fetch error:", err);
      const message =
        err instanceof Error && /^Oakland Open Data/.test(err.message)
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
