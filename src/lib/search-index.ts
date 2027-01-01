import { PUBLIC_CORPUS_RECORDS, type CorpusTier } from "@/lib/corpus-ledger";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { HELP_RESOURCES } from "@/lib/help/resources";
import { ALL_ONLINE_REPORTS } from "@/lib/reports/weekly-syntheses";
import { MONTHLY_EVIDENCE_LETTERS } from "@/lib/monthly-letters";
import { BILINGUAL_FLYER_CATALOG } from "@/lib/bilingual-resource-hub";

export type SearchResultType =
  "REPORT" | "EVIDENCE" | "JOURNALISM" | "MEDIA" | "PLACE" | "QUESTION" | "HELP";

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
  REPORT: "Reports & Syntheses",
  EVIDENCE: "Evidence & Desks",
  JOURNALISM: "Journalism",
  MEDIA: "Watch & Listen",
  PLACE: "Places & Counties",
  QUESTION: "Questions",
  HELP: "Resources, Flyers & Help",
};

function resultTypeForTier(tier: CorpusTier): SearchResultType {
  if (tier === "D") return "JOURNALISM";
  if (tier === "E") return "MEDIA";
  return "EVIDENCE";
}

const CORE_SITE_DESKS: readonly SearchResult[] = [
  {
    id: "desk-newsroom",
    type: "JOURNALISM",
    label: "Desk",
    title: "The Newsroom — Daily Three-County Homelessness & Shelter Feed",
    subtitle: "Automated intake & weekly syntheses across Alameda, Contra Costa & San Francisco",
    href: "/newsroom",
    searchText: "newsroom daily feed syntheses alerts alameda contra costa san francisco rss",
    jurisdiction: "Three-County Core",
  },
  {
    id: "desk-follow-the-money",
    type: "EVIDENCE",
    label: "Desk",
    title: "Follow the Money — Public Spending, Contracts & Audit Ledger",
    subtitle: "Measure W, Prop C, HHAP Round 7, HUD CoC renewals, and vendor contract pools",
    href: "/follow-the-money",
    searchText: "follow the money spending budget contracts measure w prop c hhap audit ledger",
    jurisdiction: "Bay Area",
  },
  {
    id: "desk-resources",
    type: "HELP",
    label: "Resource Hub",
    title: "Public Resource Center, Print Flyers & Interactive 3-County Map",
    subtitle:
      "2-1-1 / 3-1-1 routing, free legal aid, county social-service portals, and Spanish flyers",
    href: "/resources",
    searchText:
      "resources flyers spanish espanol folletos 211 311 map county social services legal aid",
    jurisdiction: "Alameda · Contra Costa · SF",
  },
  {
    id: "desk-cti",
    type: "EVIDENCE",
    label: "Workbench",
    title: "Citizens Transparency Institute — CPRA & FOIA Public Records Workbench",
    subtitle: "Browser-local public records generator, OSINT verification, and personal data audit",
    href: "/citizens-transparency",
    searchText: "cpra foia public records request workbench osint personal data audit transparency",
    jurisdiction: "California & Federal",
  },
  {
    id: "desk-data",
    type: "EVIDENCE",
    label: "Data",
    title: "Data Observatory — HUD PIT Counts (2007–2026), Maps & CSV Exports",
    subtitle:
      "Compare nine-county Point-in-Time counts, methodology breaks, and machine-readable tables",
    href: "/data",
    searchText: "data observatory pit counts hud csv json downloads maps methodology",
    jurisdiction: "Nine-County Bay Area",
  },
  {
    id: "desk-espanol",
    type: "HELP",
    label: "Centro en Español",
    title: "Recursos, Guías Comunitarias y Directorios Legales en Español (/espanol)",
    subtitle:
      "Vivienda y orientación legal (Oakland y Berkeley), Servicios de BACS, 13 PDFs en español y mapa de 3 condados",
    href: "/espanol",
    searchText:
      "espanol español guias folletos bacs oakland berkeley vivienda orientacion legal 211 311 medi-cal calfresh alameda contra costa san francisco pdf",
    jurisdiction: "Alameda · Contra Costa · San Francisco",
  },
];

function buildIndex(): SearchResult[] {
  const results: SearchResult[] = [...CORE_SITE_DESKS];

  // 1. Bay Evidence Online Reports & Weekly Three-County Evidence Syntheses (newest first)
  for (const report of [...ALL_ONLINE_REPORTS].reverse()) {
    results.push({
      id: `report-${report.slug}`,
      type: "REPORT",
      label: report.series,
      title: report.title,
      subtitle: `No. ${report.number} · ${report.displayDate} · ${report.subtitle}`,
      href: `/reports/${report.slug}`,
      searchText: [
        report.title,
        report.subtitle,
        report.summary,
        report.series,
        report.geography,
        report.displayDate,
      ]
        .join(" ")
        .toLowerCase(),
      year: report.publishedDate.slice(0, 4),
      jurisdiction: report.geography,
    });
  }

  // Flagship July 2026 reports
  results.push(
    {
      id: "report-2026-pit-demographic-divergence",
      type: "REPORT",
      label: "Flagship Report",
      title: "Beyond Visibility: San Francisco’s 2026 PIT Reductions and Longitudinal Retention",
      subtitle: "No. 01 · July 2026 · Descriptive synthesis of one-night street-count reductions",
      href: "/reports/2026-pit-demographic-divergence",
      searchText:
        "beyond visibility san francisco 2026 pit reductions longitudinal retention flagship report",
      year: 2026,
      jurisdiction: "San Francisco",
    },
    {
      id: "report-california-at-edge",
      type: "REPORT",
      label: "Flagship Report",
      title: "California at the Edge of the American Housing Crisis",
      subtitle:
        "No. 02 · July 2026 · National and California scholarly synthesis (127-record ledger)",
      href: "/reports/california-at-edge-of-the-american-housing-crisis",
      searchText:
        "california at the edge of the american housing crisis scholarly synthesis 127 record ledger",
      year: 2026,
      jurisdiction: "California & Bay Area",
    },
  );

  // 2. Monthly Evidence Digest Letters
  for (const letter of MONTHLY_EVIDENCE_LETTERS) {
    results.push({
      id: `digest-${letter.period}`,
      type: "REPORT",
      label: "Monthly Digest",
      title: letter.title,
      subtitle: letter.subtitle,
      href: `/digests/${letter.period}`,
      searchText: [letter.title, letter.subtitle, letter.periodLabel, letter.editorSynthesis]
        .join(" ")
        .toLowerCase(),
      year: letter.period.slice(0, 4),
      jurisdiction: "Alameda · Contra Costa · SF",
    });
  }

  // 3. Bilingual Flyers & Field Guides (English + Spanish searchable)
  for (const flyer of BILINGUAL_FLYER_CATALOG) {
    results.push({
      id: `flyer-${flyer.id}`,
      type: "HELP",
      label: "Print Flyer",
      title: `${flyer.editions.en.title} / ${flyer.editions.es.title}`,
      subtitle: `${flyer.id} · ${flyer.counties.join(" · ")} · EN & ES Print PDFs`,
      href: `/resources#${flyer.id}`,
      searchText: [
        flyer.id,
        flyer.counties.join(" "),
        flyer.editions.en.title,
        flyer.editions.en.summary,
        flyer.editions.es.title,
        flyer.editions.es.summary,
      ]
        .join(" ")
        .toLowerCase(),
      year: 2026,
      jurisdiction: flyer.counties.join(", "),
    });
  }

  // 4. Audited 127-record Evidence Corpus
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

  // 5. Nine-County Evidence Rooms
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

  // 6. Research Question Pathways
  for (const pathway of QUESTION_PATHWAYS) {
    results.push({
      id: `question-${pathway.slug}`,
      type: "QUESTION",
      label: "Question",
      title: pathway.question,
      subtitle: pathway.path.join(" → "),
      href: `/questions/${pathway.slug}`,
      searchText: [pathway.question, pathway.path.join(" ")].join(" ").toLowerCase(),
    });
  }

  // 7. Interactive Get Help Directory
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
    if (result.type === "REPORT") score += 6;
    if (result.type === "HELP") score += 4;

    if (score > 0) scored.push({ result, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map(({ result }) => result);
}
