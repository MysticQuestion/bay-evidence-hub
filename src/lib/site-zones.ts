export type BayEvidenceZoneSlug =
  | "coverage"
  | "transparency"
  | "newsroom"
  | "archive"
  | "investigations";

export interface ZoneModule {
  title: string;
  href: string;
  description: string;
  label?: string;
}

export interface BayEvidenceZone {
  slug: BayEvidenceZoneSlug;
  title: string;
  eyebrow: string;
  promise: string;
  question: string;
  description: string;
  modules: readonly ZoneModule[];
  principles: readonly string[];
}

export const BAY_EVIDENCE_ZONES: readonly BayEvidenceZone[] = [
  {
    slug: "coverage",
    title: "Coverage",
    eyebrow: "Subject intelligence",
    promise: "What Bay Evidence knows about the issues shaping life and public power across the Bay Area.",
    question: "What do we know about this subject, and where are the unanswered questions?",
    description:
      "Living subject hubs that organize reporting, evidence, institutions, data, documents, timelines, and open research questions by issue rather than by publication date.",
    modules: [
      {
        title: "Housing & Homelessness",
        href: "/research-domains",
        description: "Housing loss, shelter systems, supportive housing, displacement, mortality, prevention, and regional burden shifting.",
      },
      {
        title: "Public Money",
        href: "/follow-the-money",
        description: "Appropriations, contracts, grants, providers, deliverables, audits, outcomes, and unresolved fiscal questions.",
      },
      {
        title: "Police & Public Safety",
        href: "/claims-evidence",
        description: "Misconduct, use of force, oversight, settlements, surveillance, accountability records, and claims requiring verification.",
      },
      {
        title: "Nonprofits & Contractors",
        href: "/organizations",
        description: "Organizations receiving public funds, their programs, leadership, contracting relationships, audits, and documented performance.",
      },
      {
        title: "Health & Behavioral Health",
        href: "/collections/health-mortality",
        description: "Mortality, treatment systems, institutional discharge, behavioral health, substance use, and public-health evidence.",
      },
      {
        title: "Places",
        href: "/counties",
        description: "Nine-county evidence rooms for comparing local institutions, conditions, policy choices, and outcomes.",
      },
      {
        title: "Data & Measurement",
        href: "/data",
        description: "Counts, indicators, comparability, methodology, data quality, maps, downloads, and measurement disputes.",
      },
      {
        title: "Courts, Law & Rights",
        href: "/citizens-transparency/courts",
        description: "Court records, public-law research, rights, enforcement, government accountability, and procedural tools.",
      },
    ],
    principles: [
      "Subject pages are maintained as living knowledge files, not static category archives.",
      "Every major assertion should lead back to evidence, methodology, or attributed reporting.",
      "Coverage pages should expose uncertainty and research gaps as visibly as established findings.",
    ],
  },
  {
    slug: "transparency",
    title: "Transparency",
    eyebrow: "Citizens Transparency Institute",
    promise: "Find the record. Test the claim. Know what institutions hold and how to obtain it.",
    question: "How can the public obtain, authenticate, interpret, and challenge the record?",
    description:
      "Bay Evidence's civic-accountability and research-methods zone, anchored by the Citizens Transparency Institute and practical tools for public records, OSINT, government data, courts, companies, property, money, and personal-data access.",
    modules: [
      {
        title: "Citizens Transparency Institute",
        href: "/citizens-transparency",
        description: "The central civic intelligence center for public records, verification, government accountability, and public-interest research.",
      },
      {
        title: "Records Request Workbench",
        href: "/citizens-transparency/records-request",
        description: "Draft, narrow, track, document, and escalate CPRA, FOIA, and other public-records requests.",
      },
      {
        title: "OSINT Method",
        href: "/citizens-transparency/osint",
        description: "A lawful, reproducible method for source preservation, entity resolution, corroboration, contradiction testing, and uncertainty.",
      },
      {
        title: "Your Data",
        href: "/citizens-transparency/your-data",
        description: "Find, inspect, and dispute consumer, tenant, employment, identity, banking, and background-report files held about you.",
      },
      {
        title: "Transparency Resources",
        href: "/citizens-transparency/resources",
        description: "Verified entry points for government databases, courts, companies, property, money, identity, and public records.",
      },
      {
        title: "Safety, Privacy & Ethics",
        href: "/citizens-transparency/safety",
        description: "Source protection, lawful access, minimization, fair publication, anti-doxxing, corrections, and secure handling.",
      },
    ],
    principles: [
      "Transparency is a procedure: identify the custodian, define the record, preserve provenance, test the response.",
      "Open-source research must distinguish a lead from proof and a relationship from wrongdoing.",
      "The public should be able to reproduce Bay Evidence research whenever law, safety, and source protection permit.",
    ],
  },
  {
    slug: "newsroom",
    title: "Newsroom",
    eyebrow: "Current record",
    promise: "What is happening now across the Bay Area, organized for accountability rather than volume.",
    question: "What changed, why does it matter, and what prior evidence should be attached to the development?",
    description:
      "A current-events desk combining Bay Evidence reporting, verified regional reporting from other outlets, new public records, institutional developments, hearings, audits, lawsuits, funding decisions, and research intake.",
    modules: [
      {
        title: "Current News Monitor",
        href: "/news",
        description: "Human-reviewed regional news intake organized by date, geography, outlet, and article type.",
      },
      {
        title: "Latest Research Intake",
        href: "/latest-intake",
        description: "New reports, datasets, audits, scholarship, journalism, and research candidates entering the evidence system.",
      },
      {
        title: "Developments",
        href: "/changes",
        description: "Material changes in policy, funding, law, oversight, data, institutional performance, and the public record.",
      },
      {
        title: "Journalism Review",
        href: "/journalism",
        description: "Accountability and explanatory reporting placed in longer historical context.",
      },
      {
        title: "Research Reports",
        href: "/reports",
        description: "Original Bay Evidence analysis, reports, and publication-ready research products.",
      },
    ],
    principles: [
      "Newsroom intake is not endorsement; source quality, factual claims, and significance remain separate judgments.",
      "Current developments should be connected to prior records, entities, investigations, and public-money relationships.",
      "Items age into the Archive automatically; the underlying record should not be duplicated or manually moved.",
    ],
  },
  {
    slug: "archive",
    title: "Archive",
    eyebrow: "Institutional memory",
    promise: "The durable record behind the news cycle: reporting, documents, data, chronology, and source provenance.",
    question: "What happened before, what survives in the record, and how does it connect to the present?",
    description:
      "A unified historical layer for reporting, public records, datasets, government reports, court material, archival webpages, multimedia, and Bay Evidence research. One record can appear in multiple views without being duplicated.",
    modules: [
      {
        title: "Evidence Library",
        href: "/library",
        description: "Search research, public records, audits, datasets, journalism, multimedia, and official sources.",
      },
      {
        title: "Primary Documents",
        href: "/documents",
        description: "Audits, contracts, count reports, court decisions, plans, agency files, and other primary materials.",
      },
      {
        title: "Chronology",
        href: "/timeline",
        description: "Events and institutional developments arranged across time with links back to supporting records.",
      },
      {
        title: "Research Corpus",
        href: "/corpus",
        description: "The provenance-aware historical research corpus and its evidence-tier architecture.",
      },
      {
        title: "News Archive",
        href: "/news",
        description: "Current reporting preserved by month, geography, source, topic, and article type.",
      },
      {
        title: "Evidence Graph",
        href: "/graph",
        description: "Connections among agencies, programs, people, places, claims, records, and institutions.",
      },
    ],
    principles: [
      "The Archive stores provenance, retrieval dates, source identity, and material changes whenever available.",
      "Historical material should remain searchable even when a source page changes or disappears, subject to rights and safety limits.",
      "Archive organization should support both keyword retrieval and machine-assisted semantic retrieval.",
    ],
  },
  {
    slug: "investigations",
    title: "Investigations",
    eyebrow: "Accountability desk",
    promise: "Case files built from claims, records, money, entities, chronology, contradictions, and unanswered questions.",
    question: "What does sustained examination establish, what remains unresolved, and what should happen next?",
    description:
      "The prestige reporting zone. Investigations are structured case files rather than isolated long-form stories, preserving the evidence, methodology, responses, updates, corrections, and impact record behind each conclusion.",
    modules: [
      {
        title: "Follow the Money",
        href: "/follow-the-money",
        description: "Trace appropriations, contracts, providers, capacity, outcomes, audits, amendments, and fiscal accountability gaps.",
      },
      {
        title: "Claims & Evidence",
        href: "/claims-evidence",
        description: "Separate allegations, attributed statements, documented facts, corroborated findings, disputes, and unresolved claims.",
      },
      {
        title: "Research Questions",
        href: "/questions",
        description: "The open questions that drive evidence collection and determine what the newsroom investigates next.",
      },
      {
        title: "Organizations",
        href: "/organizations",
        description: "Institutional dossiers connecting public agencies, nonprofits, contractors, programs, funding, and evidence.",
      },
      {
        title: "People",
        href: "/people",
        description: "Public-interest entity records designed to preserve role history and documented institutional relationships without guilt by association.",
      },
      {
        title: "Evidence Graph",
        href: "/graph",
        description: "Relationship analysis for generating leads while keeping every connection tied to source provenance and confidence.",
      },
    ],
    principles: [
      "No criminal or ethical conclusion follows from a network connection alone.",
      "Case files must distinguish documented, corroborated, attributed, disputed, unresolved, and contradicted claims.",
      "Every major investigation maintains an impact ledger after publication rather than ending at the headline.",
    ],
  },
] as const;

export function getBayEvidenceZone(slug: BayEvidenceZoneSlug): BayEvidenceZone {
  const zone = BAY_EVIDENCE_ZONES.find((candidate) => candidate.slug === slug);
  if (!zone) throw new Error(`Unknown Bay Evidence zone: ${slug}`);
  return zone;
}
