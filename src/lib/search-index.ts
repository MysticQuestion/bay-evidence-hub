/**
 * Bay Evidence — Global Search Index
 *
 * Builds a searchable index from all authoritative content. Search results
 * clearly distinguish evidence status (VERIFIED CORPUS, PRIMARY EVIDENCE,
 * RESEARCH, JOURNALISM, HELP RESOURCE, etc.) per the problem statement.
 *
 * This is a fully static local index — no server-side search dependency.
 * Architecture allows future migration to server-side Meilisearch or similar.
 */

import { CORPUS_RECORDS } from "@/lib/corpus-ledger";
import { SOURCES } from "@/lib/sources";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { RESEARCH_DOMAINS, QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { HELP_RESOURCES } from "@/lib/help/resources";

export type SearchResultType =
  | "VERIFIED_HISTORICAL_CORPUS"
  | "PRIMARY_EVIDENCE"
  | "RESEARCH"
  | "JOURNALISM"
  | "DOCUMENTARY_AUDIO"
  | "COUNTY_ROOM"
  | "RESEARCH_DOMAIN"
  | "QUESTION_PATHWAY"
  | "HELP_RESOURCE"
  | "PENDING_REVIEW";

export interface SearchResult {
  id: string;
  type: SearchResultType;
  label: string;
  title: string;
  subtitle?: string;
  href: string;
  /** Normalized search text (lowercase, used for matching). */
  searchText: string;
  /** Year or date string for display. */
  year?: number | string;
  /** County or jurisdiction. */
  jurisdiction?: string;
}

export const TYPE_LABELS: Record<SearchResultType, string> = {
  VERIFIED_HISTORICAL_CORPUS: "Verified Historical Corpus",
  PRIMARY_EVIDENCE: "Primary Evidence",
  RESEARCH: "Research",
  JOURNALISM: "Journalism",
  DOCUMENTARY_AUDIO: "Documentary / Audio",
  COUNTY_ROOM: "County Data Room",
  RESEARCH_DOMAIN: "Research Domain",
  QUESTION_PATHWAY: "Question Pathway",
  HELP_RESOURCE: "Help Resource",
  PENDING_REVIEW: "Pending Review",
};

// Map source medium → SearchResultType
function sourceType(medium: string): SearchResultType {
  if (
    medium === "peer-reviewed" ||
    medium === "report" ||
    medium === "brief" ||
    medium === "audit" ||
    medium === "government-page" ||
    medium === "grand-jury" ||
    medium === "dataset"
  ) {
    return "PRIMARY_EVIDENCE";
  }
  if (medium === "news") return "JOURNALISM";
  if (
    medium === "documentary" ||
    medium === "podcast" ||
    medium === "video" ||
    medium === "radio"
  ) {
    return "DOCUMENTARY_AUDIO";
  }
  return "RESEARCH";
}

// ---------------------------------------------------------------------------
// Build the index (called once; result is module-level constant)
// ---------------------------------------------------------------------------

function buildIndex(): SearchResult[] {
  const results: SearchResult[] = [];

  // 1. Verified historical corpus (127 records)
  for (const record of CORPUS_RECORDS) {
    results.push({
      id: `corpus-${record.legacyId}`,
      type: "VERIFIED_HISTORICAL_CORPUS",
      label: "Corpus",
      title: record.title,
      subtitle: record.publisher,
      href: `/corpus#record-${record.legacyId}`,
      searchText: [record.title, record.publisher, record.jurisdiction, String(record.year)]
        .join(" ")
        .toLowerCase(),
      year: record.year,
      jurisdiction: record.jurisdiction,
    });
  }

  // 2. Library sources
  for (const source of SOURCES) {
    results.push({
      id: `source-${source.id}`,
      type: sourceType(source.medium),
      label: source.medium.replace(/-/g, " "),
      title: source.title,
      subtitle: source.publisher,
      href: `/library#${source.id}`,
      searchText: [
        source.title,
        source.publisher,
        source.institution ?? "",
        source.annotation,
        source.jurisdictions.join(" "),
        String(source.year),
      ]
        .join(" ")
        .toLowerCase(),
      year: source.year,
      jurisdiction: source.jurisdictions[0],
    });
  }

  // 3. County rooms
  for (const room of COUNTY_ROOMS) {
    results.push({
      id: `county-${room.slug}`,
      type: "COUNTY_ROOM",
      label: "County Data Room",
      title: `${room.name} Data Room`,
      subtitle: room.geographyNote.slice(0, 80) + (room.geographyNote.length > 80 ? "…" : ""),
      href: `/counties/${room.slug}`,
      searchText: [room.name, room.geographyNote, room.methodologyNote, room.coverageGaps.join(" ")]
        .join(" ")
        .toLowerCase(),
      jurisdiction: room.name,
    });
  }

  // 4. Research domains
  for (const [index, domain] of RESEARCH_DOMAINS.entries()) {
    results.push({
      id: `domain-${index}`,
      type: "RESEARCH_DOMAIN",
      label: "Research Domain",
      title: domain,
      href: `/research-domains#domain-${index}`,
      searchText: domain.toLowerCase(),
    });
  }

  // 5. Question pathways
  for (const pathway of QUESTION_PATHWAYS) {
    results.push({
      id: `question-${pathway.slug}`,
      type: "QUESTION_PATHWAY",
      label: "Question Pathway",
      title: pathway.question,
      subtitle: pathway.path.join(" → "),
      href: `/questions#${pathway.slug}`,
      searchText: [pathway.question, pathway.path.join(" ")].join(" ").toLowerCase(),
    });
  }

  // 6. Help resources
  for (const resource of HELP_RESOURCES) {
    if (resource.status === "INACTIVE") continue;
    results.push({
      id: `help-${resource.id}`,
      type: "HELP_RESOURCE",
      label: "Help Resource",
      title: resource.program,
      subtitle: resource.organization,
      href: `/get-help`,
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

// ---------------------------------------------------------------------------
// Search function — simple substring match with basic scoring
// ---------------------------------------------------------------------------

export function searchIndex(query: string, maxResults = 30): SearchResult[] {
  const q = query.toLowerCase().trim();
  if (!q || q.length < 2) return [];

  const scored: Array<{ result: SearchResult; score: number }> = [];

  for (const result of SEARCH_INDEX) {
    let score = 0;

    // Exact title match (highest score)
    if (result.title.toLowerCase() === q) score += 100;
    // Title starts with query
    else if (result.title.toLowerCase().startsWith(q)) score += 60;
    // Title contains query as word boundary
    else if (
      new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(result.title.toLowerCase())
    )
      score += 40;
    // Title contains query anywhere
    else if (result.title.toLowerCase().includes(q)) score += 20;

    // General search text match (lower score)
    if (score === 0 && result.searchText.includes(q)) score += 10;

    // Boost verified corpus and help resources slightly
    if (result.type === "VERIFIED_HISTORICAL_CORPUS") score += 5;
    if (result.type === "HELP_RESOURCE") score += 3;

    if (score > 0) scored.push({ result, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map((s) => s.result);
}
