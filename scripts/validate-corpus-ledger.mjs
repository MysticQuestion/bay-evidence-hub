#!/usr/bin/env node
/**
 * Bay Evidence — Corpus ledger completeness + integrity gate
 *
 * Checks:
 *   1. All 127 audited legacy IDs are present.
 *   2. No duplicate IDs.
 *   3. No missing IDs in the 1–127 range.
 *   4. SHA-256 integrity manifest matches (tamper detection).
 *
 * The integrity manifest must be regenerated via:
 *   node scripts/generate-corpus-manifest.mjs
 * whenever an authorized change to the corpus is made.
 */
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const ledgerPath = resolve("data/corpus/bahec-source-ledger.md");
const manifestPath = resolve("data/corpus/integrity-manifest.json");

const markdown = await readFile(ledgerPath, "utf8");
const idMatches = [
  ...markdown.matchAll(
    /^(\d+)\. \[[^\]]+\]\(https?:\/\/[^)]+\) — \*\*[^*]+\*\*, \d{4}\. Jurisdiction: .+\. Status: `(?:live|platform-unverified|fetch-limited|moved-or-unconfirmed)`\.$/gm,
  ),
];
const ids = idMatches.map((match) => Number(match[1]));
const unique = new Set(ids);
const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
const missing = Array.from({ length: 127 }, (_, i) => i + 1).filter((id) => !unique.has(id));

console.log(`Corpus ledger: ${ids.length} parsed records; ${unique.size} unique legacy IDs.`);
if (duplicates.length) console.error(`Duplicate IDs: ${duplicates.join(", ")}`);
if (missing.length) console.error(`Missing IDs: ${missing.join(", ")}`);

if (ids.length !== 127 || unique.size !== 127 || duplicates.length || missing.length) {
  console.error(
    "Corpus completeness gate failed. Bay Evidence requires all 127 audited historical records.",
  );
  process.exit(1);
}

console.log("Corpus completeness gate passed: all 127 audited historical records are present.");

// Integrity manifest verification.
let manifest;
try {
  const raw = await readFile(manifestPath, "utf8");
  manifest = JSON.parse(raw);
} catch {
  console.error(
    "Corpus integrity manifest not found at data/corpus/integrity-manifest.json.\n" +
      "Generate it with: node scripts/generate-corpus-manifest.mjs",
  );
  process.exit(1);
}

const normalized = markdown.replace(/\r\n/g, "\n");
const currentHash = createHash("sha256").update(normalized, "utf8").digest("hex");

if (currentHash !== manifest.sha256) {
  console.error(
    "CORPUS INTEGRITY GATE FAILED\n" +
      `  Manifest hash: ${manifest.sha256}\n` +
      `  Current hash:  ${currentHash}\n\n` +
      "The corpus ledger has been modified since the manifest was generated.\n" +
      "If this is an authorized change, regenerate:\n" +
      "  node scripts/generate-corpus-manifest.mjs\n" +
      "and commit both files together with a review note. See EVIDENCE_PROMOTION_WORKFLOW.md §4.",
  );
  process.exit(1);
}

console.log(`Corpus integrity gate passed: SHA-256 ${currentHash.slice(0, 16)}… matches manifest.`);
