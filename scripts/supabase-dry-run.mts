// Supabase migration dry run — parity report.
// Reads the in-app TypeScript data modules and reports what the proposed
// schema in supabase/dry-run/0001_bay_evidence_schema.sql would receive.
// Read-only: touches no database and changes no files.
//
//   npx tsx scripts/supabase-dry-run.mts

import { readFileSync } from "node:fs";
import { SOURCES } from "../src/lib/sources";
import { HELP_RESOURCES } from "../src/lib/help/resources";
import { BREAKING_DEVELOPMENTS } from "../src/lib/breaking-developments";
import { NEWS_ARCHIVE } from "../src/lib/news-archive";
import { FEATURED_INVESTIGATIONS } from "../src/lib/data/featured-investigations";

// The app parses the ledger via a `?raw` import, which plain Node cannot
// resolve, so re-apply the same record regex here against the markdown.
const RECORD_RE =
  /^(\d+)\. \[([^\]]+)\]\((https?:\/\/[^)]+)\) — \*\*([^*]+)\*\*, (\d{4})\. Jurisdiction: (.+)\. Status: `([^`]+)`\.$/;
const ledger = readFileSync("data/corpus/bahec-source-ledger.md", "utf8")
  .split(/\r?\n/)
  .map((line) => line.trim().match(RECORD_RE))
  .filter((m): m is RegExpMatchArray => Boolean(m))
  .map((m) => ({ legacyId: Number(m[1]) }));

const sourceIds = new Set(SOURCES.map((s) => s.id));
const orphanFeatured = FEATURED_INVESTIGATIONS.filter(
  (f) => !sourceIds.has(f.sourceId),
).map((f) => f.sourceId);

const dupes = <T>(ids: T[]) =>
  [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];

const rows = [
  ["public.sources", SOURCES.length, dupes(SOURCES.map((s) => s.id))],
  ["public.corpus_records", ledger.length, dupes(ledger.map((r) => r.legacyId))],
  [
    "public.breaking_developments",
    BREAKING_DEVELOPMENTS.length,
    dupes(BREAKING_DEVELOPMENTS.map((d) => d.id)),
  ],
  ["public.news_archive", NEWS_ARCHIVE.length, dupes(NEWS_ARCHIVE.map((n) => n.id))],
  ["public.help_resources", HELP_RESOURCES.length, dupes(HELP_RESOURCES.map((r) => r.id))],
  [
    "public.featured_investigations",
    FEATURED_INVESTIGATIONS.length,
    dupes(FEATURED_INVESTIGATIONS.map((f) => f.sourceId)),
  ],
] as const;

console.log("Supabase migration dry run — no database was contacted.\n");
for (const [table, count, dup] of rows) {
  console.log(
    `${table.padEnd(32)} ${String(count).padStart(4)} rows` +
      (dup.length ? `  ⚠ duplicate keys: ${dup.join(", ")}` : ""),
  );
}

const problems: string[] = [];
if (ledger.length < 127) problems.push(`corpus ledger has ${ledger.length} records, expected >= 127`);
if (orphanFeatured.length)
  problems.push(`featured_investigations FK would fail for: ${orphanFeatured.join(", ")}`);
for (const r of HELP_RESOURCES) {
  if (!r.lastVerified || !r.verificationSource)
    problems.push(`help_resources ${r.id} violates NOT NULL on verification columns`);
}
for (const [, , dup] of rows) if (dup.length) problems.push(`duplicate primary keys: ${dup.join(", ")}`);

console.log(
  problems.length
    ? `\n✗ ${problems.length} blocking issue(s):\n- ${problems.join("\n- ")}`
    : "\n✓ All rows satisfy the proposed constraints. Schema is safe to promote to supabase/migrations/.",
);
process.exit(problems.length ? 1 : 0);
