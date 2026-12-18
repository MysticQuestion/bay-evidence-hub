#!/usr/bin/env node
// Regression guard for canonical URLs (Bay Evidence, 2026-10-22).
// The site emits exactly one absolute https://bayevidence.com canonical from
// src/routes/__root.tsx. Per-route rel="canonical" links are forbidden because
// TanStack Router concatenates nested route heads: a parent's canonical then
// shadows its children, and relative hrefs resolve to whatever host served the
// page (for example *.vercel.app).
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const failures = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|jsx?)$/.test(name) && !name.endsWith("routeTree.gen.ts")) {
      const src = readFileSync(p, "utf8");
      if (p.endsWith(join("routes", "__root.tsx"))) continue;
      if (/rel:\s*["']canonical["']/.test(src))
        failures.push(`${p.replace(ROOT, "")}: declares its own rel="canonical"`);
    }
  }
}
walk(join(ROOT, "src"));

const root = readFileSync(join(ROOT, "src/routes/__root.tsx"), "utf8");
if (!/<CanonicalLink\s*\/>/.test(root))
  failures.push("src/routes/__root.tsx: <CanonicalLink /> is not rendered in <head>");
const seo = readFileSync(join(ROOT, "src/lib/seo.ts"), "utf8");
if (!/SITE_URL\s*=\s*"https:\/\/bayevidence\.com"/.test(seo))
  failures.push('src/lib/seo.ts: SITE_URL must be "https://bayevidence.com"');

if (failures.length) {
  console.error("Canonical check FAILED:\n- " + failures.join("\n- "));
  process.exit(1);
}
console.log(
  "Canonical check passed: one absolute bayevidence.com canonical from the root; no per-route canonicals.",
);
