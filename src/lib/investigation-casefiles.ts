export type InvestigationCaseStatus =
  | "scoping"
  | "records"
  | "reporting"
  | "editorial-review"
  | "published"
  | "dormant"
  | "closed";

export interface InvestigationCaseFile {
  slug: string;
  title: string;
  desk: string;
  status: InvestigationCaseStatus;
  question: string;
  purpose: string;
  jurisdictions: readonly string[];
  coverage: readonly string[];
  workingQuestions: readonly string[];
  startingPoints: readonly {
    label: string;
    href: string;
    description: string;
  }[];
}

/**
 * These are reporting files, not completed findings. Their questions and
 * scopes may change as records arrive. No item below asserts misconduct.
 */
export const INVESTIGATION_CASEFILES: readonly InvestigationCaseFile[] = [
  {
    slug: "the-dead-of-the-bay",
    title: "The Dead of the Bay",
    desk: "Housing · Homelessness · Mortality",
    status: "scoping",
    question:
      "What can the public record establish about deaths among people experiencing homelessness and within Bay Area homelessness-response systems?",
    purpose:
      "Build a nine-county, source-auditable mortality record that can distinguish what is known from what is missing, identify recurring institutional contexts, and support careful reporting about preventable harm without reducing people to a count.",
    jurisdictions: ["Nine-county Bay Area"],
    coverage: ["Homelessness", "Mortality", "Supportive housing", "Public health"],
    workingQuestions: [
      "Which counties publish sufficiently comparable mortality records, and where are the largest documentation gaps?",
      "What causes, locations, housing situations, and institutional contacts can be established from public records?",
      "How often do deaths occur in shelters, interim housing, permanent supportive housing, hospitals, streets, vehicles, or other settings when those categories are documented?",
      "Which agencies or contracted systems possessed relevant information before or after a death, without assuming that institutional contact establishes responsibility?",
      "What changes in mortality are genuine and what changes are artifacts of definitions, reporting practices, or incomplete records?",
    ],
    startingPoints: [
      {
        label: "Health & mortality evidence",
        href: "/collections/health-mortality",
        description: "Existing research and source material concerning health, mortality, and homelessness.",
      },
      {
        label: "County evidence rooms",
        href: "/counties",
        description: "Nine-county geography and source structure for local mortality research.",
      },
      {
        label: "Primary documents",
        href: "/documents",
        description: "Government reports, audits, methodology files, and other source records.",
      },
    ],
  },
  {
    slug: "homelessness-money-machine",
    title: "The Homelessness Money Machine",
    desk: "Public Money · Contracts · Outcomes",
    status: "scoping",
    question:
      "How does homelessness funding move from appropriation to agency, contractor, subcontractor, program capacity, reported output, and durable outcome across the Bay Area?",
    purpose:
      "Create a reproducible money-and-performance record that reconciles public spending with contracts, program promises, audits, amendments, and reported outcomes while clearly separating unreconciled records from allegations of financial wrongdoing.",
    jurisdictions: ["Nine-county Bay Area", "California"],
    coverage: ["Public money", "Homelessness", "Nonprofits", "Contractors", "Audits"],
    workingQuestions: [
      "How much money can be traced from appropriations into identifiable contracts, grants, programs, and administrative costs?",
      "Which organizations receive funding from multiple jurisdictions or funding streams for related services?",
      "What performance measures are attached to major contracts and how consistently are results publicly reported?",
      "How often do contract amendments materially change price, scope, capacity, or duration?",
      "Where do audits, evaluations, or outcome reports identify recurring weaknesses, and what happened afterward?",
      "Which apparent gaps reflect missing public records rather than evidence of missing money?",
    ],
    startingPoints: [
      {
        label: "Follow the Money",
        href: "/follow-the-money",
        description: "Existing appropriation, contract, provider, capacity, and accountability research.",
      },
      {
        label: "Organizations",
        href: "/organizations",
        description: "Institutional records for agencies, nonprofits, providers, and contractors.",
      },
      {
        label: "CTI records workbench",
        href: "/citizens-transparency/records-request",
        description: "Public-records workflow for obtaining contracts, invoices, audits, and performance material.",
      },
    ],
  },
  {
    slug: "accountability-files",
    title: "The Accountability Files",
    desk: "Police · Public Safety · Oversight",
    status: "scoping",
    question:
      "What can public records establish about serious police misconduct, use of force, discipline, settlements, oversight, and officer movement across Bay Area agencies?",
    purpose:
      "Build a source-linked regional accountability file that connects incidents, agencies, officers, findings, court records, settlements, oversight actions, and subsequent employment while preserving the difference between an allegation, a sustained finding, a judicial result, and an unresolved claim.",
    jurisdictions: ["Nine-county Bay Area", "California"],
    coverage: ["Police", "Public safety", "Civil rights", "Oversight", "Settlements"],
    workingQuestions: [
      "Which public records are available for serious uses of force and sustained misconduct, and which agencies remain difficult to audit?",
      "How should Bay Evidence reconcile officer identity across agencies without merging people based on name similarity alone?",
      "What do settlements, judgments, disciplinary records, and oversight findings each establish—and what do they not establish?",
      "When officers move between agencies, what documented history is visible to the public?",
      "Which incidents or institutional patterns warrant original reporting rather than database inclusion alone?",
    ],
    startingPoints: [
      {
        label: "Claims & Evidence",
        href: "/claims-evidence",
        description: "Bay Evidence framework for separating attributed claims, documentation, corroboration, disputes, and unresolved facts.",
      },
      {
        label: "CTI OSINT method",
        href: "/citizens-transparency/osint",
        description: "Entity resolution, source preservation, corroboration, and contradiction testing.",
      },
      {
        label: "Primary documents",
        href: "/documents",
        description: "Source records and government materials relevant to accountability reporting.",
      },
    ],
  },
] as const;

export function getInvestigationCaseFile(slug: string): InvestigationCaseFile | undefined {
  return INVESTIGATION_CASEFILES.find((caseFile) => caseFile.slug === slug);
}

export function formatInvestigationStatus(status: InvestigationCaseStatus): string {
  return status
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
