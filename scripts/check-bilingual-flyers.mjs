// Enforces permanent English + Spanish parity across all past, current, and future
// Bay Evidence flyers and field manuals under public/downloads/, and verifies cohesive
// categorization in src/lib/bilingual-resource-hub.ts and data/publications-manifest.json.
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const fail = (msg) => failures.push(msg);

const hubPath = path.join(root, "src/lib/bilingual-resource-hub.ts");
const manifestPath = path.join(root, "data/publications-manifest.json");
const downloadsDir = path.join(root, "public/downloads");

const hubSource = await readFile(hubPath, "utf8");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

if (manifest.bilingual_policy !== "REQUIRED_EN_AND_ES") {
  fail("data/publications-manifest.json must declare bilingual_policy: REQUIRED_EN_AND_ES");
}

const allowedCategories = new Set([
  "triage-211",
  "legal-rights",
  "housing-tenants",
  "benefits-identity",
  "institutional",
]);

const manifestItems = manifest.flyers_and_guides ?? [];
if (manifestItems.length < 13) {
  fail(`Expected at least 13 bilingual flyer entries in publications-manifest.json, found ${manifestItems.length}`);
}

const registeredDownloadUrls = new Set();

async function verifyPdfAsset(relUrl, label) {
  if (!relUrl || !relUrl.startsWith("/downloads/") || !relUrl.endsWith(".pdf")) {
    fail(`${label} must be a /downloads/*.pdf path (got "${relUrl}")`);
    return;
  }
  const fullPath = path.join(root, "public", relUrl);
  try {
    const buf = await readFile(fullPath);
    if (buf.length < 1024) {
      fail(`${label} (${relUrl}) is unexpectedly small (${buf.length} bytes)`);
    }
    const head = buf.subarray(0, 16).toString("latin1");
    const tail = buf.subarray(Math.max(0, buf.length - 2048)).toString("latin1");
    if (!head.startsWith("%PDF-")) {
      fail(`${label} (${relUrl}) does not start with %PDF-`);
    }
    if (!tail.includes("%%EOF")) {
      fail(`${label} (${relUrl}) is missing %%EOF trailer`);
    }
    registeredDownloadUrls.add(relUrl);
  } catch {
    fail(`${label} file is missing on disk: public${relUrl}`);
  }
}

for (const item of manifestItems) {
  if (!item.id) {
    fail("Manifest flyer entry is missing id");
    continue;
  }
  if (!allowedCategories.has(item.category)) {
    fail(`${item.id} has invalid category "${item.category}"`);
  }
  if (!item.title_en?.trim() || !item.title_es?.trim()) {
    fail(`${item.id} must declare non-empty title_en and title_es`);
  }
  if (item.pdf_url_en === item.pdf_url_es) {
    fail(`${item.id} must point to distinct English and Spanish PDFs (${item.pdf_url_en})`);
  }
  await verifyPdfAsset(item.pdf_url_en, `${item.id} English PDF`);
  await verifyPdfAsset(item.pdf_url_es, `${item.id} Spanish PDF`);

  if (!hubSource.includes(`id: "${item.id}"`)) {
    fail(`${item.id} is in data/publications-manifest.json but missing from BILINGUAL_FLYER_CATALOG in src/lib/bilingual-resource-hub.ts`);
  }
  if (!hubSource.includes(`"${item.pdf_url_en}"`)) {
    fail(`${item.id} pdf_url_en (${item.pdf_url_en}) is not wired into src/lib/bilingual-resource-hub.ts`);
  }
  if (!hubSource.includes(`"${item.pdf_url_es}"`)) {
    fail(`${item.id} pdf_url_es (${item.pdf_url_es}) is not wired into src/lib/bilingual-resource-hub.ts`);
  }
}

// Verify every PDF inside public/downloads/ belongs to a registered bilingual pair (zero single-language orphans)
const diskFiles = (await readdir(downloadsDir)).filter((f) => f.toLowerCase().endsWith(".pdf"));
for (const filename of diskFiles) {
  const relUrl = `/downloads/${filename}`;
  if (!registeredDownloadUrls.has(relUrl)) {
    fail(
      `Orphan PDF public/downloads/${filename} is not registered in a bilingual (EN + ES) pair. See docs/BILINGUAL_FLYER_WORKFLOW.md to pair and categorize future flyers.`,
    );
  }
}

// Editorial rule: resource directories state verified agency contacts and statutes without boilerplate advice commentary
const bannedPatterns = [
  /not\s+legal\s+advice/i,
  /does\s+not\s+constitute\s+legal\s+advice/i,
  /for\s+informational\s+purposes\s+only/i,
  /no\s+constituye\s+asesoramiento\s+legal/i,
  /no\s+es\s+asesor[ií]a\s+legal/i,
];
for (const rel of [
  "src/lib/bilingual-resource-hub.ts",
  "src/lib/three-county-map-data.ts",
  "src/routes/resources.tsx",
  "src/routes/flyers.tsx",
]) {
  const text = await readFile(path.join(root, rel), "utf8");
  for (const rx of bannedPatterns) {
    if (rx.test(text)) {
      fail(`${rel} contains prohibited boilerplate phrasing matching ${rx}`);
    }
  }
}

if (failures.length) {
  console.error("Bilingual flyer parity check failed:");
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}

console.log(
  `Bilingual flyer parity check passed: ${manifestItems.length} categorized EN+ES publication pairs (${registeredDownloadUrls.size} verified PDFs) with zero single-language orphans.`,
);
