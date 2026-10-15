#!/usr/bin/env node
// Asset integrity checks (blocking):
//  1. Every PDF under public/ is structurally complete: %PDF- header,
//     a startxref pointer near the end, and a %%EOF marker.
//  2. Every image URL assigned to url/src/image-like keys in src/ is loadable in production:
//     remote hosts must be allowed by the CSP img-src in src/start.ts,
//     and root-relative paths must exist in public/.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";

const root = process.cwd();
const failures = [];

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// 1. PDFs
const pdfs = walk(join(root, "public")).filter((p) => extname(p).toLowerCase() === ".pdf");
for (const file of pdfs) {
  const buf = readFileSync(file);
  const rel = relative(root, file);
  const head = buf.subarray(0, 5).toString("latin1");
  const tail = buf.subarray(Math.max(0, buf.length - 2048)).toString("latin1");
  if (head !== "%PDF-") failures.push(`${rel}: missing %PDF- header`);
  else if (!/startxref\s+\d+/.test(tail))
    failures.push(
      `${rel}: no startxref near end of file (truncated or corrupt, ${buf.length} bytes)`,
    );
  else if (!tail.includes("%%EOF"))
    failures.push(`${rel}: no %%EOF marker (truncated, ${buf.length} bytes)`);
}

// 2. Images
const startTs = existsSync(join(root, "src/start.ts"))
  ? readFileSync(join(root, "src/start.ts"), "utf8")
  : "";
const imgSrc = (startTs.match(/img-src ([^"]+)"/) || [])[1] || "";
const allowedHosts = imgSrc
  .split(/\s+/)
  .filter((t) => t.startsWith("https://"))
  .map((t) => new URL(t).host);
const imageRe =
  /\b(?:url|src|image|imageUrl|thumbnail|poster)\s*[:=]\s*\{?\s*["'`]((?:https?:\/\/[^"'`\s]+|\/[A-Za-z0-9_\-./%]+)\.(?:jpe?g|png|webp|gif|avif|svg))(?:\?[^"'`\s]*)?["'`]/gi;
const sources = walk(join(root, "src")).filter((p) => /\.(tsx?|jsx?|css|json)$/.test(p));
for (const file of sources) {
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(imageRe)) {
    const url = m[1];
    const rel = relative(root, file);
    if (url.startsWith("http")) {
      const host = new URL(url).host;
      if (imgSrc && !allowedHosts.includes(host))
        failures.push(`${rel}: image host ${host} is blocked by CSP img-src (${url})`);
    } else if (url.startsWith("/") && !url.startsWith("//")) {
      if (!existsSync(join(root, "public", decodeURIComponent(url))))
        failures.push(`${rel}: local image ${url} not found in public/`);
    }
  }
}

console.log(`Checked ${pdfs.length} PDFs and ${sources.length} source files.`);
if (failures.length) {
  console.error(`Asset integrity: ${failures.length} failure(s)`);
  for (const f of failures) console.error(`  FAIL ${f}`);
  process.exit(1);
}
console.log("Asset integrity: PASS");
