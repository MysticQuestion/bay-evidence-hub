// Fails when source code links to an internal path that has no route or public file.
// Added after the October digest shipped a link to the nonexistent /journalists route (fixed in #248).
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function filesUnder(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const full = path.join(directory, entry.name);
      return entry.isDirectory() ? filesUnder(full) : [full];
    }),
  );
  return nested.flat();
}

// TanStack file routes: "a.b.$c.tsx" -> /a/b/:c ; "x[.]xml.ts" -> /x.xml ; "data_.y" -> /data/y ; "index" -> parent.
const routeDir = path.join(root, "src/routes");
const routePatterns = [];
for (const file of await filesUnder(routeDir)) {
  if (!/\.(tsx|ts)$/.test(file)) continue;
  const rel = path.relative(routeDir, file).replace(/\.(tsx|ts)$/, "");
  if (rel === "__root" || rel.split(/[/.]/).some((s) => s.startsWith("-"))) continue;
  const segments = rel
    .replace(/\[\.\]/g, "\u0000")
    .split(/[/.]/)
    .map((s) => s.replace(/\u0000/g, ".").replace(/_$/, ""))
    .filter((s) => s && s !== "index" && !s.startsWith("_"));
  routePatterns.push(segments);
}

const publicDir = path.join(root, "public");
const publicPaths = new Set(
  (await filesUnder(publicDir)).map((f) => "/" + path.relative(publicDir, f).split(path.sep).join("/")),
);

function routeExists(target) {
  const parts = target.split("/").filter(Boolean);
  return routePatterns.some(
    (pattern) =>
      (pattern.length === parts.length ||
        (pattern.at(-1) === "$" && parts.length >= pattern.length - 1)) &&
      pattern.every((seg, i) => seg === "$" || seg.startsWith("$") || seg === parts[i]),
  );
}

const linkPattern = /\b(?:href|to)\s*[=:]\s*\{?\s*["'`](\/[^"'`#?\s$]*)/g;
const failures = [];
const sourceFiles = (await filesUnder(path.join(root, "src"))).filter(
  (f) => /\.(tsx|ts)$/.test(f) && !f.includes(`${path.sep}routeTree.gen`),
);
let checked = 0;
for (const file of sourceFiles) {
  const source = await readFile(file, "utf8");
  for (const match of source.matchAll(linkPattern)) {
    const target = decodeURI(match[1]).replace(/\/+$/, "") || "/";
    if (target.startsWith("//")) continue;
    checked += 1;
    if (target === "/" || publicPaths.has(target) || routeExists(target)) continue;
    const line = source.slice(0, match.index).split("\n").length;
    failures.push(`${path.relative(root, file)}:${line} links to ${target}, which has no route or public file`);
  }
}

if (failures.length) {
  console.error("Internal link check failed:");
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}
console.log(`Internal link check passed: ${checked} literal internal links resolve to routes or public files.`);
