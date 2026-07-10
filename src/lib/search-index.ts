import { PUBLIC_CORPUS_RECORDS, type CorpusTier } from "@/lib/corpus-ledger";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { HELP_RESOURCES } from "@/lib/help/resources";

export type SearchResultType =
  | "EVIDENCE"
  | "JOURNALISM"
  | "MEDIA"
  | "PLACE"
  | "QUESTION"
  | "HELP";

export interface SearchResult {
  id: string;
  type: SearchResultType;
  label: string;
  title: string;
  subtitle?: string;
  href: string;
  searchText: string;
  year?: number | string;
  jurisdiction?: string;
}

export const TYPE_LABELS: Record<SearchResultType, string> = {
  EVIDENCE: "Evidence",
  JOURNALISM: "Journalism",
  MEDIA: "Watch & Listen",
  PLACE: "Places",
  QUESTION: "Questions",
  HELP: "Help",
};

function resultTypeForTier(tier: CorpusTier): SearchResultType {
  if (tier === "D") return "JOURNALISM";
  if (tier === "E") return "MEDIA";
  return "EVIDENCE";
}

function buildIndex(): SearchResult[] {
  const results: SearchResult[] = [];

  for (const record of PUBLIC_CORPUS_RECORDS) {
    const type = resultTypeForTier(record.tier);
    results.push({
      id: `source-${record.legacyId}`,
      type,
      label: TYPE_LABELS[type],
      title: record.title,
      subtitle: record.publisher,
      href: record.url,
      searchText: [record.title, record.publisher, record.jurisdiction, String(record.year)]
        .join(" ")
        .toLowerCase(),
      year: record.year,
      jurisdiction: record.jurisdiction,
    });
  }

  for (const room of COUNTY_ROOMS) {
    results.push({
      id: `county-${room.slug}`,
      type: "PLACE",
      label: "Place",
      title: room.name,
      subtitle: room.geographyNote.slice(0, 100) + (room.geographyNote.length > 100 ? "…" : ""),
      href: `/counties/${room.slug}`,
      searchText: [room.name, room.geographyNote, room.coverageGaps.join(" ")]
        .join(" ")
        .toLowerCase(),
      jurisdiction: room.name,
    });
  }

  for (const pathway of QUESTION_PATHWAYS) {
    results.push({
      id: `question-${pathway.slug}`,
      type: "QUESTION",
      label: "Question",
      title: pathway.question,
      subtitle: pathway.path.join(" → "),
      href: "/questions",
      searchText: [pathway.question, pathway.path.join(" ")].join(" ").toLowerCase(),
    });
  }

  for (const resource of HELP_RESOURCES) {
    if (resource.status === "INACTIVE") continue;
    results.push({
      id: `help-${resource.id}`,
      type: "HELP",
      label: "Help",
      title: resource.program,
      subtitle: resource.organization,
      href: "/get-help",
      searchText: [
        resource.program,
        resource.organization,
        resource.counties.join(" "),
        resource.serviceTypes.join(" "),
        resource.notes ?? "",
      ]
        .join(" ")
        .toLowerCase(),
      jurisdiction: resource.counties.join(", "),
    });
  }

  return results;
}

export const SEARCH_INDEX: SearchResult[] = buildIndex();

export function searchIndex(query: string, maxResults = 30): SearchResult[] {
  const q = query.toLowerCase().trim();
  if (!q || q.length < 2) return [];

  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const wordPattern = new RegExp(`\\b${escaped}`);
  const scored: Array<{ result: SearchResult; score: number }> = [];

  for (const result of SEARCH_INDEX) {
    const title = result.title.toLowerCase();
    let score = 0;

    if (title === q) score += 100;
    else if (title.startsWith(q)) score += 60;
    else if (wordPattern.test(title)) score += 40;
    else if (title.includes(q)) score += 20;

    if (score === 0 && result.searchText.includes(q)) score += 10;
    if (result.type === "HELP") score += 3;

    if (score > 0) scored.push({ result, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map(({ result }) => result);
}
