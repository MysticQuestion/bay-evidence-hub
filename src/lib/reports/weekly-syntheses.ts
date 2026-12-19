import weeklySynthesesPayload from "../../../data/reports/weekly-syntheses.json";
import { DECEMBER_2026_REPORTS } from "./december-2026-reports";
import type { EvidenceReport } from "./types";

export const WEEKLY_SYNTHESIS_REPORTS: EvidenceReport[] = (
  (weeklySynthesesPayload.reports ?? []) as EvidenceReport[]
).sort(
  (a, b) =>
    a.publishedDate.localeCompare(b.publishedDate) ||
    Number(a.number) - Number(b.number),
);

/**
 * Chronologically ordered online reports (oldest -> newest), combining static
 * investigative briefs (03..12) with automated end-of-week Three-County Weekly
 * Evidence Syntheses (13+). Reversing places the newest Weekly Evidence Brief first.
 */
export const ALL_ONLINE_REPORTS: EvidenceReport[] = [
  ...DECEMBER_2026_REPORTS,
  ...WEEKLY_SYNTHESIS_REPORTS,
].sort(
  (a, b) =>
    a.publishedDate.localeCompare(b.publishedDate) ||
    Number(a.number) - Number(b.number),
);

export function getOnlineReport(slug: string): EvidenceReport | undefined {
  return ALL_ONLINE_REPORTS.find((report) => report.slug === slug);
}
