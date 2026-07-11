import ledgerMarkdown from "../../data/corpus/bahec-source-ledger.md?raw";

export type CorpusTier = "A" | "B" | "C" | "D" | "E";
export type CorpusAuditStatus =
  "live" | "platform-unverified" | "fetch-limited" | "moved-or-unconfirmed";

export interface CorpusRecord {
  legacyId: number;
  title: string;
  url: string;
  publisher: string;
  year: number;
  jurisdiction: string;
  tier: CorpusTier;
  auditStatus: CorpusAuditStatus;
}

const RECORD_RE =
  /^(\d+)\. \[([^\]]+)\]\((https?:\/\/[^)]+)\) — \*\*([^*]+)\*\*, (\d{4})\. Jurisdiction: (.+)\. Status: `([^`]+)`\.$/;

export function parseCorpusLedger(markdown: string): CorpusRecord[] {
  const records: CorpusRecord[] = [];
  let tier: CorpusTier | null = null;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    const tierMatch = line.match(/^## Tier ([A-E])$/);
    if (tierMatch) {
      tier = tierMatch[1] as CorpusTier;
      continue;
    }
    if (!tier) continue;

    const match = line.match(RECORD_RE);
    if (!match) continue;

    const [, id, title, url, publisher, year, jurisdiction, auditStatus] = match;
    records.push({
      legacyId: Number(id),
      title,
      url,
      publisher,
      year: Number(year),
      jurisdiction,
      tier,
      auditStatus: auditStatus as CorpusAuditStatus,
    });
  }

  return records.sort((a, b) => a.legacyId - b.legacyId);
}

function normalizedDestination(url: string) {
  try {
    const parsed = new URL(url);
    parsed.hash = "";
    parsed.search = "";
    parsed.pathname = parsed.pathname.replace(/\/+$/, "") || "/";
    return parsed.toString().toLowerCase();
  } catch {
    return url
      .trim()
      .toLowerCase()
      .replace(/[?#].*$/, "")
      .replace(/\/+$/, "");
  }
}

function deduplicateByDestination(records: CorpusRecord[]) {
  const seen = new Set<string>();
  const unique: CorpusRecord[] = [];

  for (const record of records) {
    const key = normalizedDestination(record.url);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(record);
  }

  return unique;
}

/** Full internal ledger, including records whose destinations need review. */
export const CORPUS_RECORDS = parseCorpusLedger(ledgerMarkdown);
export const CORPUS_RECORD_COUNT = CORPUS_RECORDS.length;

/**
 * Reader-facing source set: only live destinations, with identical destinations
 * collapsed to one work so the same publication cannot appear twice merely
 * because it entered the ledger through more than one record.
 */
export const PUBLIC_CORPUS_RECORDS = deduplicateByDestination(
  CORPUS_RECORDS.filter((record) => record.auditStatus === "live"),
);
export const PUBLIC_CORPUS_RECORD_COUNT = PUBLIC_CORPUS_RECORDS.length;

export function corpusIntegrity() {
  const ids = CORPUS_RECORDS.map((record) => record.legacyId);
  const uniqueIds = new Set(ids);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  const missingIds = Array.from({ length: 127 }, (_, i) => i + 1).filter(
    (id) => !uniqueIds.has(id),
  );

  return {
    count: CORPUS_RECORDS.length,
    uniqueCount: uniqueIds.size,
    duplicateIds: Array.from(new Set(duplicateIds)),
    missingIds,
    valid: CORPUS_RECORDS.length === 127 && uniqueIds.size === 127 && missingIds.length === 0,
  };
}
