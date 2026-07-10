import ledgerMarkdown from "../../data/corpus/bahec-source-ledger.md?raw";

export type CorpusTier = "A" | "B" | "C" | "D" | "E";
export type CorpusAuditStatus =
  | "live"
  | "platform-unverified"
  | "fetch-limited"
  | "moved-or-unconfirmed";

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

const RECORD_RE = /^(\d+)\. \[([^\]]+)\]\((https?:\/\/[^)]+)\) — \*\*([^*]+)\*\*, (\d{4})\. Jurisdiction: (.+)\. Status: `([^`]+)`\.$/;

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

export const CORPUS_RECORDS = parseCorpusLedger(ledgerMarkdown);
export const CORPUS_RECORD_COUNT = CORPUS_RECORDS.length;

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
