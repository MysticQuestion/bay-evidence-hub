// What-Changed Ledger. Seeded ONLY with verified known changes with a
// primary source. Records without a primary source are marked PENDING_REVIEW
// and never presented as fact.

export type ChangeSignificance = "structural" | "operational" | "methodological" | "fiscal" | "legal";
export type ChangeReviewState = "verified" | "pending-review";

export interface ChangeEvent {
  slug: string;
  dateDetected: string; // ISO
  subject: string;
  previousState: string;
  newState: string;
  evidence: string;    // URL to primary source
  significance: ChangeSignificance;
  geography: string;
  linkedEntities?: string[]; // organization slugs
  reviewState: ChangeReviewState;
}

export const CHANGES: ChangeEvent[] = [
  {
    slug: "grants-pass-2024",
    dateDetected: "2024-06-28",
    subject: "Grants Pass v. Johnson — U.S. Supreme Court decision",
    previousState: "Martin v. Boise limited criminalization of sleeping in public when no shelter available.",
    newState: "Grants Pass permits jurisdictions to enforce anti-camping ordinances regardless of shelter availability.",
    evidence: "https://www.supremecourt.gov/opinions/23pdf/23-175_19m2.pdf",
    significance: "legal",
    geography: "United States",
    reviewState: "verified",
  },
  {
    slug: "cal-auditor-hhap-2024",
    dateDetected: "2024-04-09",
    subject: "California State Auditor: state has not consistently tracked homelessness spending outcomes",
    previousState: "State reported HHAP + Homekey outcomes primarily via aggregated dashboards.",
    newState: "Auditor found the state cannot reliably report cost-effectiveness of state homelessness programs.",
    evidence: "https://www.auditor.ca.gov/reports/2023-102/index.html",
    significance: "fiscal",
    geography: "California",
    linkedEntities: ["cal-auditor", "cal-ich", "cal-bcsh"],
    reviewState: "verified",
  },
  {
    slug: "caspeh-published-2023",
    dateDetected: "2023-06-20",
    subject: "CASPEH — California Statewide Study of People Experiencing Homelessness published",
    previousState: "No large-N California-representative survey of causes of adult homelessness.",
    newState: "UCSF Benioff HI publishes representative-sample findings on income, arrears, and structural causes.",
    evidence: "https://homelessness.ucsf.edu/our-impact/our-studies/california-statewide-study-people-experiencing-homelessness",
    significance: "methodological",
    geography: "California",
    linkedEntities: ["ucsf-benioff-hi"],
    reviewState: "verified",
  },
];
