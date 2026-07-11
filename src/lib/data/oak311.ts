// Types and small aggregators for Oakland 311 encampment reports.
// Data comes from the SeeClickFix public JSON API (Oakland OAK 311 runs on
// SeeClickFix) via the server function in src/lib/oak311.functions.ts.

export type Oak311Status = "open" | "acknowledged" | "closed" | "archived";

export type Oak311Report = {
  id: number;
  status: Oak311Status;
  requestType: string;
  summary: string;
  address: string;
  lat: number | null;
  lng: number | null;
  openedAt: string; // ISO
  closedAt: string | null; // ISO
  updatedAt: string; // ISO
  url: string; // SeeClickFix issue URL
};

export type Oak311Snapshot = {
  reports: Oak311Report[];
  fetchedAt: string;
  source: {
    name: string;
    url: string;
  };
  error?: string;
};

export function openReports(reports: Oak311Report[]): Oak311Report[] {
  return reports.filter((r) => r.status === "open" || r.status === "acknowledged");
}

export function openedSince(reports: Oak311Report[], days: number): Oak311Report[] {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return reports.filter((r) => new Date(r.openedAt).getTime() >= cutoff);
}

// Bucket by ISO week-start (Monday) for the last `weeks` weeks. Returns oldest first.
export function countsByWeek(
  reports: Oak311Report[],
  weeks: number,
): { weekStart: string; count: number }[] {
  const now = new Date();
  // Anchor on the Monday of the current week.
  const day = now.getUTCDay(); // 0 Sun..6 Sat
  const offsetToMonday = (day + 6) % 7;
  const monday = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - offsetToMonday),
  );
  const buckets: { weekStart: string; count: number }[] = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const start = new Date(monday.getTime() - i * 7 * 24 * 60 * 60 * 1000);
    buckets.push({ weekStart: start.toISOString().slice(0, 10), count: 0 });
  }
  const index = new Map(buckets.map((b, i) => [b.weekStart, i]));
  for (const r of reports) {
    const d = new Date(r.openedAt);
    const dDay = d.getUTCDay();
    const dOffset = (dDay + 6) % 7;
    const wk = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - dOffset))
      .toISOString()
      .slice(0, 10);
    const i = index.get(wk);
    if (i !== undefined) buckets[i].count += 1;
  }
  return buckets;
}

export function medianAgeDays(reports: Oak311Report[]): number {
  if (reports.length === 0) return 0;
  const now = Date.now();
  const ages = reports
    .map((r) => (now - new Date(r.openedAt).getTime()) / (24 * 60 * 60 * 1000))
    .sort((a, b) => a - b);
  const mid = Math.floor(ages.length / 2);
  return ages.length % 2 === 0 ? (ages[mid - 1] + ages[mid]) / 2 : ages[mid];
}
