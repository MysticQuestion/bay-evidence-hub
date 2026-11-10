#!/usr/bin/env node
/**
 * Blocking integrity checks for reader-facing resource downloads.
 * Fail closed: missing manifest or corrupt/mismatched assets exit 1.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(root, "data/resource-downloads/download-manifest.json");
const failures = [];
const fail = (msg) => failures.push(msg);

const MIME_BY_EXT = {
  ".pdf": "application/pdf",
  ".csv": "text/csv",
  ".md": "text/markdown",
  ".html": "text/html",
  ".htm": "text/html",
  ".txt": "text/plain",
};

if (!existsSync(manifestPath)) {
  console.error(`FAIL missing ${relative(root, manifestPath)}`);
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const ids = new Set();
const slugs = new Set();
const paths = new Set();

if (!manifest.version || !/^v\d{4}-\d{2}-\d{2}$/.test(manifest.version))
  fail("manifest.version must look like vYYYY-MM-DD");
if (!manifest.packageSlug) fail("manifest.packageSlug required");
if (!manifest.title || !manifest.summary || !manifest.disclaimer) fail("title/summary/disclaimer required");
if (!Array.isArray(manifest.assets) || manifest.assets.length < 1) fail("manifest.assets empty");

const allowedCounties = new Set(["Alameda", "San Francisco", "Contra Costa"]);
const counties = manifest.scope?.counties || [];
if (counties.length < 1) fail("manifest.scope.counties required");
for (const c of counties) {
  if (!allowedCounties.has(c)) fail(`scope county not allowed: ${c}`);
}
if (!manifest.scope?.notCovered) fail("manifest.scope.notCovered required");

// Private path / audit leakage guard
const blob = JSON.stringify(manifest);
if (/\/workspace\/|clinical-independent-audit|PASS_PUBLIC_EDUCATIONAL|must-?fix/i.test(blob))
  fail("public manifest appears to contain private paths or internal audit prose");

for (const asset of manifest.assets) {
  if (!asset.id || ids.has(asset.id)) fail(`duplicate or missing id: ${asset.id}`);
  ids.add(asset.id);
  if (!asset.slug || slugs.has(asset.slug)) fail(`duplicate or missing slug: ${asset.slug}`);
  slugs.add(asset.slug);
  if (!asset.path?.startsWith("/downloads/resources/v"))
    fail(`${asset.id}: path must be versioned under /downloads/resources/v…`);
  if (paths.has(asset.path)) fail(`duplicate path ${asset.path}`);
  paths.add(asset.path);

  const abs = join(root, "public", asset.path.replace(/^\//, ""));
  if (!existsSync(abs)) {
    fail(`${asset.id}: missing file ${asset.path}`);
    continue;
  }
  const buf = readFileSync(abs);
  if (buf.length < 64) fail(`${asset.id}: file too small (${buf.length})`);
  if (asset.bytes !== buf.length) fail(`${asset.id}: bytes ${asset.bytes} != actual ${buf.length}`);
  const digest = createHash("sha256").update(buf).digest("hex");
  if (asset.sha256 !== digest)
    fail(`${asset.id}: sha256 mismatch`);

  const ext = extname(asset.path).toLowerCase();
  const expectedMime = MIME_BY_EXT[ext];
  if (!expectedMime) fail(`${asset.id}: unsupported extension ${ext}`);
  if (asset.mime && !asset.mime.startsWith(expectedMime.split(";")[0]))
    fail(`${asset.id}: mime ${asset.mime} does not match extension ${ext}`);
  if (asset.format === "html" && ext !== ".html" && ext !== ".htm")
    fail(`${asset.id}: html format requires .html path`);
  // HTML companions are legitimate downloadable/read-online assets — do not reject.

  if (asset.format === "pdf" || expectedMime === "application/pdf") {
    const head = buf.subarray(0, 5).toString("latin1");
    const tail = buf.subarray(Math.max(0, buf.length - 2048)).toString("latin1");
    if (head !== "%PDF-") fail(`${asset.id}: missing %PDF- header`);
    if (!/startxref\s+\d+/.test(tail)) fail(`${asset.id}: no startxref (truncated?)`);
    if (!tail.includes("%%EOF")) fail(`${asset.id}: no %%EOF`);
  } else if (asset.format === "csv" || expectedMime.startsWith("text/csv")) {
    const text = buf.toString("utf8");
    const lines = text.split(/\r?\n/).filter((l) => l.trim());
    if (lines.length < 2) fail(`${asset.id}: CSV needs header + rows`);
    if (!lines[0].includes(",")) fail(`${asset.id}: CSV missing header row`);
    if (asset.rows != null && lines.length - 1 !== asset.rows)
      fail(`${asset.id}: CSV data rows ${lines.length - 1} != manifest.rows ${asset.rows}`);
  } else if (["md", "html", "txt"].includes(asset.format) || expectedMime.startsWith("text/")) {
    if (!buf.toString("utf8").trim()) fail(`${asset.id}: empty text asset`);
  }
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
for (const file of walk(join(root, "public/downloads"))) {
  const rel = relative(root, file).split("\\").join("/");
  if (/unreviewed|DO-NOT-PUBLISH|clinical-independent-audit/i.test(rel))
    fail(`forbidden artifact in public: ${rel}`);
}

if (failures.length) {
  console.error(`Resource downloads: ${failures.length} failure(s)`);
  for (const f of failures) console.error(`  FAIL ${f}`);
  process.exit(1);
}
console.log(
  `Resource downloads: PASS (${manifest.assets.length} assets, version ${manifest.version})`,
);
