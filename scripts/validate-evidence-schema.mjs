#!/usr/bin/env node
// Warn (today) / fail (after cutover) if Source records lack the governance
// metadata required by DATA_GOVERNANCE.md §1. Never mutates data.
//
// Cutover: 2027-01-01. Before that date, missing fields emit a per-record
// warning and CI passes. On/after that date the script exits non-zero.

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const CUTOVER = new Date("2027-01-01T00:00:00Z");
const REQUIRED_FIELDS = [
  "publishedAt",
  "retrievedAt",
  "expectedCadence",
  "lastReviewedAt",
  "quality",
];

const here = dirname(fileURLToPath(import.meta.url));
const sourcesPath = resolve(here, "../src/lib/sources.ts");
const text = await readFile(sourcesPath, "utf8");

// Lightweight parser: extract record blocks by matching `{ id: "…", …  },`.
// Good enough for a schema-presence check without pulling in a TS parser.
const idRe = /id:\s*"([^"]+)"/g;
const ids = Array.from(text.matchAll(idRe)).map((m) => m[1]);

const findings = [];
for (const id of ids) {
  // Locate the block that starts at this id (up to the next `id: "…"`).
  const start = text.indexOf(`id: "${id}"`);
  const next = text.indexOf('id: "', start + 5);
  const block = text.slice(start, next === -1 ? undefined : next);
  const missing = REQUIRED_FIELDS.filter(
    (field) => !new RegExp(`\\b${field}\\s*:`).test(block),
  );
  if (missing.length) {
    findings.push({ id, missing });
  }
}

const now = new Date();
const beforeCutover = now < CUTOVER;

console.log(
  `Evidence schema check: ${ids.length} records inspected. ${findings.length} incomplete.`,
);
console.log(`Governance cutover: ${CUTOVER.toISOString().slice(0, 10)}.`);

if (findings.length) {
  const preview = findings.slice(0, 25);
  for (const f of preview) {
    console.log(`  · ${f.id} — missing: ${f.missing.join(", ")}`);
  }
  if (findings.length > preview.length) {
    console.log(`  … and ${findings.length - preview.length} more.`);
  }
}

if (!beforeCutover && findings.length) {
  console.error(
    `\nGovernance cutover has passed. ${findings.length} records still missing required fields.`,
  );
  process.exit(1);
}

if (beforeCutover && findings.length) {
  console.log(
    `\n[warn] Governance fields are optional until ${CUTOVER.toISOString().slice(0, 10)}. CI will fail after that date if these records remain incomplete.`,
  );
}
