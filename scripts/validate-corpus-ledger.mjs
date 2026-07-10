#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const ledgerPath = resolve("data/corpus/bahec-source-ledger.md");
const markdown = await readFile(ledgerPath, "utf8");
const idMatches = [...markdown.matchAll(/^(\d+)\. \[[^\]]+\]\(https?:\/\/[^)]+\) — \*\*[^*]+\*\*, \d{4}\. Jurisdiction: .+\. Status: `(?:live|platform-unverified|fetch-limited|moved-or-unconfirmed)`\.$/gm)];
const ids = idMatches.map((match) => Number(match[1]));
const unique = new Set(ids);
const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
const missing = Array.from({ length: 127 }, (_, i) => i + 1).filter((id) => !unique.has(id));

console.log(`Corpus ledger: ${ids.length} parsed records; ${unique.size} unique legacy IDs.`);
if (duplicates.length) console.error(`Duplicate IDs: ${duplicates.join(", ")}`);
if (missing.length) console.error(`Missing IDs: ${missing.join(", ")}`);

if (ids.length !== 127 || unique.size !== 127 || duplicates.length || missing.length) {
  console.error("Corpus completeness gate failed. Bay Evidence requires all 127 audited historical records.");
  process.exit(1);
}

console.log("Corpus completeness gate passed: all 127 audited historical records are present.");
