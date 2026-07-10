import { CORPUS_RECORDS } from "@/lib/corpus-ledger";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { RESEARCH_COLLECTIONS } from "@/lib/research-collections";
import { CLAIMS_EVIDENCE, QUESTION_PATHWAYS, UNKNOWN_REGISTRY } from "@/lib/research-architecture";
import { REGIONAL_HELP_RESOURCES } from "@/lib/help-resources";

export type SearchItemType =
  | "EVIDENCE"
  | "COUNTY"
  | "COLLECTION"
  | "QUESTION"
  | "UNKNOWN"
  | "CLAIM"
  | "HELP"
  | "PAGE";

export interface SearchItem {
  id: string;
  type: SearchItemType;
  title: string;
  description: string;
  keywords: string;
  href: string;
  external: boolean;
  status?: string;
}

const PAGES: SearchItem[] = [
  { id: "page-corpus", type: "PAGE", title: "Research Corpus", description: "Critical literature review and interpretive synthesis, 2016–2026.", keywords: "literature review scholarship synthesis bibliography", href: "/corpus", external: false },
  { id: "page-library", type: "PAGE", title: "Evidence Library", description: "The 127-record audited historical source ledger.", keywords: "sources records bibliography citations", href: "/library", external: false },
  { id: "page-data", type: "PAGE", title: "Bay Data Observatory", description: "Indicators, comparisons, maps, data explorer, downloads, and quality controls.", keywords: "data charts maps indicators csv json", href: "/data", external: false },
  { id: "page-money", type: "PAGE", title: "Follow the Money", description: "Appropriations, contracts, providers, utilization, and durable outcomes.", keywords: "budget spending funding contract audit provider cost", href: "/follow-the-money", external: false },
  { id: "page-documents", type: "PAGE", title: "Document Room", description: "Primary documents, audits, count materials, court records, and government reports.", keywords: "pdf audit court report primary documents", href: "/documents", external: false },
  { id: "page-changes", type: "PAGE", title: "What Changed?", description: "Monitoring ledger for important data, legal, policy, and oversight changes.", keywords: "change monitoring update policy law data", href: "/changes", external: false },
  { id: "page-methodology", type: "PAGE", title: "Methodology", description: "Evidence hierarchy, stock versus flow, cross-sectional and longitudinal evidence, and version control.", keywords: "methods pit hmis hic longitudinal cross-sectional", href: "/methodology", external: false },
  { id: "page-corrections", type: "PAGE", title: "Corrections", description: "Public correction ledger and interpretation cautions.", keywords: "corrections error grants pass proposition c caspeh", href: "/corrections", external: false },
  { id: "page-intake", type: "PAGE", title: "Latest Intake", description: "Automated discovery queue, separated from authoritative evidence.", keywords: "pending review discovery crossref research intake", href: "/latest-intake", external: false },
  { id: "page-community", type: "PAGE", title: "Community Input", description: "Suggest sources, report changes, add context, and identify evidence gaps.", keywords: "contribute suggest report lived experience community", href: "/community-input", external: false },
  { id: "page-help", type: "PAGE", title: "Get Help", description: "Verified and clearly dated starting points for direct assistance.", keywords: "shelter housing crisis food health 211 hotline assistance", href: "/get-help", external: false },
  { id: "page-oak311", type: "PAGE", title: "OAK 311 Research Feed", description: "Privacy-reduced Oakland encampment-related service-request research feed.", keywords: "oakland 311 seeclickfix encampment service requests", href: "/oak-311", external: false },
];

export const SEARCH_INDEX: SearchItem[] = [
  ...PAGES,
  ...CORPUS_RECORDS.map((record): SearchItem => ({
    id: `evidence-${record.legacyId}`,
    type: "EVIDENCE",
    title: record.title,
    description: `${record.publisher} · ${record.year} · ${record.jurisdiction}`,
    keywords: `${record.publisher} ${record.year} ${record.jurisdiction} tier ${record.tier} ${record.auditStatus}`,
    href: record.url,
    external: true,
    status: `TIER ${record.tier} · ${record.auditStatus.toUpperCase()}`,
  })),
  ...COUNTY_ROOMS.map((room): SearchItem => ({
    id: `county-${room.slug}`,
    type: "COUNTY",
    title: room.name,
    description: room.geographyNote,
    keywords: `${room.methodologyNote} ${room.coverageGaps.join(" ")} ${room.publicRecordTargets.join(" ")}`,
    href: `/counties/${room.slug}`,
    external: false,
    status: "COUNTY DATA ROOM",
  })),
  ...RESEARCH_COLLECTIONS.map((collection): SearchItem => ({
    id: `collection-${collection.slug}`,
    type: "COLLECTION",
    title: collection.title,
    description: collection.description,
    keywords: `${collection.researchQuestion} ${collection.keywords.join(" ")}`,
    href: `/collections/${collection.slug}`,
    external: false,
    status: "RESEARCH COLLECTION",
  })),
  ...QUESTION_PATHWAYS.map((question): SearchItem => ({
    id: `question-${question.slug}`,
    type: "QUESTION",
    title: question.question,
    description: question.path.join(" → "),
    keywords: question.path.join(" "),
    href: "/questions",
    external: false,
    status: "QUESTION PATHWAY",
  })),
  ...UNKNOWN_REGISTRY.map((unknown, index): SearchItem => ({
    id: `unknown-${index + 1}`,
    type: "UNKNOWN",
    title: unknown.question,
    description: unknown.why,
    keywords: `${unknown.likelyHolders.join(" ")} ${unknown.obstacle} ${unknown.resolution}`,
    href: "/unknowns",
    external: false,
    status: `${unknown.priority.toUpperCase()} RESEARCH GAP`,
  })),
  ...CLAIMS_EVIDENCE.map((claim, index): SearchItem => ({
    id: `claim-${index + 1}`,
    type: "CLAIM",
    title: `“${claim.claim}”`,
    description: `Evidence required: ${claim.evidenceNeeded}`,
    keywords: claim.evidenceNeeded,
    href: "/claims-evidence",
    external: false,
    status: "CLAIM TEST",
  })),
  ...REGIONAL_HELP_RESOURCES.map((resource): SearchItem => ({
    id: resource.id,
    type: "HELP",
    title: resource.program,
    description: `${resource.organization} · ${resource.county} · ${resource.serviceTypes.join(" · ")}`,
    keywords: `${resource.population.join(" ")} ${resource.accessMode} ${resource.phone ?? ""}`,
    href: "/get-help",
    external: false,
    status: `${resource.status} · CHECKED ${resource.lastVerified}`,
  })),
];

export function searchBayEvidence(query: string): SearchItem[] {
  const terms = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (terms.length === 0) return [];

  return SEARCH_INDEX
    .map((item) => {
      const title = item.title.toLowerCase();
      const haystack = `${item.title} ${item.description} ${item.keywords}`.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 8;
        if (haystack.includes(term)) score += 2;
      }
      if (terms.every((term) => haystack.includes(term))) score += 6;
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .map((entry) => entry.item);
}
