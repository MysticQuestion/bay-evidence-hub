// Shared shape for the data-driven report editions rendered by src/routes/reports.$slug.tsx.
// Every figure in a report must come from a primary record listed in its sources,
// and every claim row carries one of the charter's evidence labels.

export type ClaimLabel =
  | "VERIFIED"
  | "DOCUMENTED CLAIM"
  | "PARTIALLY VERIFIED"
  | "DISPUTED"
  | "UNVERIFIED"
  | "OUTDATED"
  | "SUPERSEDED";

export type SourceClass = "OFFICIAL EVIDENCE" | "ACADEMIC RESEARCH" | "LEGAL" | "JOURNALISM";

export interface ReportSource {
  title: string;
  publisher: string;
  date: string;
  url: string;
  sourceClass: SourceClass;
  note?: string;
}

export interface ReportClaim {
  claim: string;
  label: ClaimLabel;
  basis: string;
}

export interface ReportChart {
  /** Registry id in data/editorial-intelligence (collection photo_media_assets, media_type data_chart). */
  assetId: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
}

export interface ReportTable {
  caption: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

export interface ReportSection {
  heading: string;
  paragraphs: string[];
}

export interface WeeklyVisualBar {
  label: string;
  count: number;
  sharePct: number;
  detail: string;
}

export interface WeeklyVisualSpec {
  title: string;
  subtitle: string;
  weekWindowLabel: string;
  totalRecords: number;
  countyBars: WeeklyVisualBar[];
  domainBars: WeeklyVisualBar[];
  caption: string;
  credit: string;
}

export interface EvidenceReport {
  slug: string;
  number: string;
  series: "Evidence Brief" | "Follow the Money Brief" | "Weekly Evidence Brief";
  /** "authored" marks a weekly report written from cited sources, with [n] markers in its text. */
  method?: "authored";
  /** First day covered by an authored weekly report; publishedDate is the last. */
  windowStart?: string;
  publishedDate: string;
  displayDate: string;
  reviewedDate: string;
  /** Report-level evidence status, using the charter labels. */
  status: string;
  title: string;
  subtitle: string;
  summary: string;
  geography: string;
  keyFigures: { value: string; label: string; note: string }[];
  chart?: ReportChart;
  weeklyVisual?: WeeklyVisualSpec;
  sections: ReportSection[];
  table?: ReportTable;
  claims: ReportClaim[];
  limits: string[];
  openQuestions: string[];
  sources: ReportSource[];
  related: { label: string; href: string }[];
  registryIds: string[];
}
