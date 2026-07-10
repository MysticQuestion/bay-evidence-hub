// Document Room. Bay Evidence's document records are, at this stage, a
// live index into the audit, grand-jury, and government-report records
// that already live in the Sources corpus. External archive status is
// reported honestly: "not-archived" unless a Wayback/Perma URL has been
// confirmed.

import { SOURCES } from "@/lib/sources";
import type { Source } from "@/lib/sources";

export type DocumentType =
  | "audit"
  | "grand-jury"
  | "budget"
  | "contract"
  | "meeting-packet"
  | "court-filing"
  | "environmental-review"
  | "rfp"
  | "grant-application"
  | "performance-report"
  | "org-chart"
  | "correspondence"
  | "policy-manual"
  | "administrative-guidance"
  | "government-report";

export type ArchiveStatus = "not-archived" | "wayback-archived" | "perma-archived" | "internal-copy";

export interface DocumentRecord {
  id: string;
  title: string;
  publisher: string;
  documentType: DocumentType;
  year: number;
  jurisdictions: Source["jurisdictions"];
  url: string;
  archiveStatus: ArchiveStatus;
  archiveUrl?: string;
  ocrSearchable: boolean;
  retrievedAt?: string;
  linkedOrganizationSlugs?: string[];
  notes?: string;
}

// Live projection from SOURCES: promote all audits, grand-jury reports,
// government-agency reports, and reports to first-class Document records.
// No new records fabricated; the source URL is the primary retrieval URL.
export const DOCUMENTS: DocumentRecord[] = SOURCES.flatMap((s: Source): DocumentRecord[] => {
  let documentType: DocumentType | null = null;
  if (s.medium === "audit") documentType = "audit";
  else if (s.medium === "grand-jury") documentType = "grand-jury";
  else if (s.medium === "report" && s.position === "government-agency") documentType = "government-report";
  else if (s.medium === "report" && s.position === "government-audit") documentType = "audit";
  if (!documentType) return [];
  return [{
    id: `doc:${s.id}`,
    title: s.title,
    publisher: s.publisher,
    documentType,
    year: s.year,
    jurisdictions: s.jurisdictions,
    url: s.url,
    archiveStatus: "not-archived",
    ocrSearchable: true, // assumption for PDF-native gov docs; overridden per record when known
    retrievedAt: s.retrievedAt,
    notes: s.annotation,
  }];
});

export const DOCUMENT_TYPE_LABEL: Record<DocumentType, string> = {
  audit: "Audit",
  "grand-jury": "Grand jury",
  budget: "Budget",
  contract: "Contract",
  "meeting-packet": "Meeting packet",
  "court-filing": "Court filing",
  "environmental-review": "Environmental review",
  rfp: "RFP",
  "grant-application": "Grant application",
  "performance-report": "Performance report",
  "org-chart": "Org chart",
  correspondence: "Correspondence",
  "policy-manual": "Policy manual",
  "administrative-guidance": "Administrative guidance",
  "government-report": "Government report",
};

export const ARCHIVE_STATUS_LABEL: Record<ArchiveStatus, string> = {
  "not-archived": "Not archived",
  "wayback-archived": "Wayback archive",
  "perma-archived": "Perma.cc archive",
  "internal-copy": "Internal copy",
};
