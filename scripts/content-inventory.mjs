import { createHash } from "node:crypto";
import { readFile, readdir, stat, mkdir, writeFile } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const auditDir = join(root, "docs", "audits");
const verify = process.argv.includes("--verify");
const baselineCommit = (await readFile(join(root, ".git"), "utf8").catch(() => "")).trim();
const assetExtensions = new Set([
  ".pdf",
  ".csv",
  ".json",
  ".xlsx",
  ".xls",
  ".zip",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".avif",
  ".gif",
  ".mp3",
  ".wav",
  ".mp4",
  ".webm",
]);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if ([".git", "node_modules", ".output", "dist", ".tanstack", ".wrangler"].includes(entry.name))
      continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function routeFromFile(path) {
  const name = relative(join(root, "src", "routes"), path).replace(/\.tsx?$/, "");
  if (name === "__root" || name === "README") return null;
  if (name === "index") return "/";
  if (name === "sitemap[.]xml") return "/sitemap.xml";
  return `/${name
    .replace(/\.index$/, "")
    .replaceAll(".", "/")
    .replace(/\$([A-Za-z0-9_]+)/g, ":$1")}`;
}

function uniq(items) {
  return [...new Set(items)].sort();
}

const files = await walk(root);
const textFiles = files.filter((file) =>
  [".ts", ".tsx", ".md", ".json", ".yml", ".yaml", ".css", ".html"].includes(extname(file)),
);
const texts = await Promise.all(
  textFiles.map(async (file) => [file, await readFile(file, "utf8")]),
);
const combined = texts.map(([, text]) => text).join("\n");

const routes = files
  .filter((file) => file.startsWith(join(root, "src", "routes")) && /\.tsx?$/.test(file))
  .map((file) => ({ path: routeFromFile(file), file: relative(root, file) }))
  .filter((route) => route.path);
const routePatterns = routes.map(
  (route) => new RegExp(`^${route.path.replace(/:[^/]+/g, "[^/]+")}/?$`),
);
const internalLinks = uniq(
  [...combined.matchAll(/(?:to|href)\s*=\s*["'`]((?:\/(?!\/))[^"'`?#]*)/g)].map(
    (match) => match[1],
  ),
);
const externalUrls = uniq(
  [...combined.matchAll(/https?:\/\/[^\s"'`<>)\]]+/g)].map((match) =>
    match[0].replace(/[.,;:]$/, ""),
  ),
);
const breakingIds = uniq(
  [...combined.matchAll(/\bid:\s*["'](BE-[^"']+)["']/g)].map((match) => match[1]),
);
const newsIds = uniq(
  [...combined.matchAll(/\bid:\s*["'](NA-[^"']+)["']/g)].map((match) => match[1]),
);
const ledger = await readFile(join(root, "data", "corpus", "bahec-source-ledger.md"), "utf8");
const corpusIds = [...ledger.matchAll(/^(\d+)\. \[/gm)].map((match) => Number(match[1]));
const assets = [];
for (const file of files.filter((file) => assetExtensions.has(extname(file).toLowerCase()))) {
  const buffer = await readFile(file);
  const info = await stat(file);
  assets.push({
    path: relative(root, file),
    extension: extname(file).toLowerCase(),
    bytes: info.size,
    sha256: sha256(buffer),
  });
}
assets.sort((a, b) => a.path.localeCompare(b.path));

const imageRegisters = [];
for (const [file, text] of texts.filter(([file]) => file.endsWith(".asset.json"))) {
  const parsed = JSON.parse(text);
  imageRegisters.push({ path: relative(root, file), ...parsed });
}

const missingInternalRoutes = internalLinks.filter((link) => {
  if (link.startsWith("/reports/") && assetExtensions.has(extname(link)))
    return !assets.some((asset) => `/${asset.path.replace(/^public\//, "")}` === link);
  if (assetExtensions.has(extname(link)))
    return !assets.some((asset) => `/${asset.path.replace(/^public\//, "")}` === link);
  return !routePatterns.some((pattern) => pattern.test(link));
});
const duplicateCorpusIds = corpusIds.filter((id, index) => corpusIds.indexOf(id) !== index);
const duplicateBreakingIds = breakingIds.filter((id, index) => breakingIds.indexOf(id) !== index);

const inventory = {
  generatedAt: new Date().toISOString(),
  baselineCommit: "4911d500c13bed92d160f1304b125973a99c333f",
  counts: {
    routes: routes.length,
    internalLinks: internalLinks.length,
    externalUrls: externalUrls.length,
    corpusRecords: corpusIds.length,
    breakingDevelopments: breakingIds.length,
    newsArchiveItems: newsIds.length,
    assets: assets.length,
    imageRegisters: imageRegisters.length,
  },
  routes,
  internalLinks,
  externalUrls,
  corpusIds,
  breakingIds,
  newsIds,
  assets,
  imageRegisters,
  validation: {
    missingInternalRoutes,
    duplicateCorpusIds: uniq(duplicateCorpusIds),
    duplicateBreakingIds: uniq(duplicateBreakingIds),
    zeroByteAssets: assets.filter((asset) => asset.bytes === 0).map((asset) => asset.path),
  },
};

await mkdir(auditDir, { recursive: true });
const prefix = verify ? "final" : "baseline";
await writeFile(
  join(auditDir, `${prefix}-content-inventory.json`),
  `${JSON.stringify(inventory, null, 2)}\n`,
);
await writeFile(
  join(auditDir, `${prefix}-route-manifest.json`),
  `${JSON.stringify({ baselineCommit: inventory.baselineCommit, routes, internalLinks, missingInternalRoutes }, null, 2)}\n`,
);
await writeFile(
  join(auditDir, `${prefix}-download-manifest.json`),
  `${JSON.stringify({ baselineCommit: inventory.baselineCommit, assets: assets.filter((asset) => assetExtensions.has(asset.extension)) }, null, 2)}\n`,
);
await writeFile(
  join(auditDir, `${prefix}-visual-asset-register.json`),
  `${JSON.stringify({ baselineCommit: inventory.baselineCommit, images: imageRegisters }, null, 2)}\n`,
);
await writeFile(
  join(auditDir, `${prefix}-content-inventory.md`),
  `# ${prefix === "baseline" ? "Baseline" : "Final"} content inventory\n\n` +
    `Baseline commit: \`${inventory.baselineCommit}\`\n\n` +
    `Generated: ${inventory.generatedAt}\n\n` +
    `| Measure | Count |\n| --- | ---: |\n` +
    Object.entries(inventory.counts)
      .map(([key, value]) => `| ${key} | ${value} |`)
      .join("\n") +
    `\n\n## Preservation checks\n\n` +
    `- Missing internal destinations: ${missingInternalRoutes.length}\n` +
    `- Duplicate corpus IDs: ${inventory.validation.duplicateCorpusIds.length}\n` +
    `- Duplicate development IDs: ${inventory.validation.duplicateBreakingIds.length}\n` +
    `- Zero-byte assets: ${inventory.validation.zeroByteAssets.length}\n\n` +
    `This inventory records paths, IDs, URLs, byte sizes, and SHA-256 hashes. It contains no environment values or credentials.\n`,
);

const blockers = [
  corpusIds.length < 127 ? `Corpus count decreased to ${corpusIds.length}` : null,
  inventory.validation.duplicateCorpusIds.length ? "Duplicate corpus IDs" : null,
  inventory.validation.duplicateBreakingIds.length ? "Duplicate development IDs" : null,
  inventory.validation.zeroByteAssets.length ? "Zero-byte assets" : null,
].filter(Boolean);
console.log(
  JSON.stringify(
    { prefix, counts: inventory.counts, warnings: { missingInternalRoutes }, blockers },
    null,
    2,
  ),
);
if (blockers.length) process.exit(1);
