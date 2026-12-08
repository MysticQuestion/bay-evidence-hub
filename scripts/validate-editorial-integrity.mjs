import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ledgerDirectory = path.join(root, "data/editorial-intelligence");
const expectedCollections = [
  "developments",
  "laws_policies_initiatives",
  "funding_contracts",
  "litigation_judicial",
  "research_literature",
  "data_releases_metrics",
  "programs_interventions",
  "claims_verification",
  "organizations_agencies",
  "journalists_contributors",
  "photo_media_assets",
  "monthly_digests",
  "corrections_supersessions",
];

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

const failures = [];
const fail = (message) => failures.push(message);
const ledgerFiles = (await readdir(ledgerDirectory))
  .filter((name) => /^\d{4}-\d{2}\.json$/.test(name))
  .sort();
const ledgers = await Promise.all(
  ledgerFiles.map(async (name) => ({
    name,
    data: JSON.parse(await readFile(path.join(ledgerDirectory, name), "utf8")),
  })),
);

for (const { name, data } of ledgers) {
  for (const collection of expectedCollections) {
    if (!Array.isArray(data.records?.[collection])) {
      fail(`${name} is missing editorial-intelligence collection: ${collection}`);
    }
  }
}

const relationshipVocabulary = new Set(
  ledgers.flatMap(({ data }) => data.relationship_vocabulary ?? []),
);
const records = ledgers.flatMap(({ name, data }) =>
  expectedCollections.flatMap((collection) =>
    (data.records?.[collection] ?? []).map((record) => ({ ...record, collection, ledger: name })),
  ),
);
const ids = new Set();
for (const record of records) {
  if (!record.id) {
    fail(`Record in ${record.collection} is missing an id`);
    continue;
  }
  if (ids.has(record.id)) fail(`Duplicate editorial-intelligence id: ${record.id}`);
  ids.add(record.id);
  if (!record.status) fail(`${record.id} is missing a verification or workflow status`);
  if (!record.last_verified) fail(`${record.id} is missing last_verified`);
  if (!Array.isArray(record.source_urls)) fail(`${record.id} is missing source_urls`);
}

for (const record of records) {
  for (const relationship of record.relationships ?? []) {
    if (!relationshipVocabulary.has(relationship.type)) {
      fail(`${record.id} uses unknown relationship type: ${relationship.type}`);
    }
    if (!ids.has(relationship.target)) {
      fail(`${record.id} points to missing relationship target: ${relationship.target}`);
    }
  }
}

const routeDir = path.join(root, "src/routes");
const routeFiles = (await filesUnder(routeDir)).filter((file) => /\.(tsx|ts)$/.test(file));
const photoUses = new Map();
for (const file of routeFiles) {
  const source = await readFile(file, "utf8");
  for (const match of source.matchAll(/EDITORIAL_IMAGES\.([A-Za-z0-9_]+)/g)) {
    const relative = path.relative(root, file).split(path.sep).join("/");
    const uses = photoUses.get(match[1]) ?? [];
    uses.push(relative);
    photoUses.set(match[1], uses);
  }
}

// Data charts (media_type "data_chart") are original Bay Evidence visualizations rendered by
// the report pages. They are checked here instead of through EDITORIAL_IMAGES: the file must
// exist in public/, carry alt text, caption, credit and dimensions, and be referenced by the
// report content that declares its asset id. Any chart path used in report content must be
// registered. Added 2026-12-08 with reports 03-12.
const registeredCharts = records.filter(
  (record) => record.collection === "photo_media_assets" && record.media_type === "data_chart",
);
const reportContentDirectory = path.join(root, "src/lib/reports");
const reportContent = (
  await Promise.all(
    (await filesUnder(reportContentDirectory))
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => readFile(file, "utf8")),
  )
).join("\n");
const chartPathsInContent = new Set(
  [...reportContent.matchAll(/src:\s*"(\/images\/reports\/[^"]+)"/g)].map((match) => match[1]),
);
for (const chart of registeredCharts) {
  for (const field of ["asset_id", "path", "alt", "caption", "credit", "dimensions", "current_use", "current_route"]) {
    if (!chart[field]) fail(`Chart ${chart.id} is missing ${field}`);
  }
  if (chart.path) {
    try {
      await readFile(path.join(root, "public", chart.path));
    } catch {
      fail(`Chart ${chart.id} file not found in public/: ${chart.path}`);
    }
    if (!chartPathsInContent.has(chart.path)) fail(`Chart ${chart.id} (${chart.path}) is not used by any report`);
  }
  if (!reportContent.includes(`assetId: "${chart.id}"`)) {
    fail(`Chart ${chart.id} is not declared by report content`);
  }
  if (chart.duplicate_use_flag !== false) fail(`Chart ${chart.id} has a duplicate-use flag`);
}
for (const chartPath of chartPathsInContent) {
  if (!registeredCharts.some((chart) => chart.path === chartPath)) {
    fail(`Report chart ${chartPath} is not registered in photo_media_assets`);
  }
}

const registeredPhotos = records.filter(
  (record) => record.collection === "photo_media_assets" && record.media_type !== "data_chart",
);
for (const photo of registeredPhotos) {
  const uses = photoUses.get(photo.asset_key) ?? [];
  if (photo.publication_state === "held") {
    if (uses.length) {
      fail(`Held photo ${photo.asset_key} is still rendered in ${uses.join(", ")}`);
    }
    if (photo.current_use) {
      fail(`Held photo ${photo.asset_key} still declares current_use ${photo.current_use}`);
    }
  } else if (uses.length !== 1 || uses[0] !== photo.current_use) {
    fail(
      `Photo ${photo.asset_key} must have one registered public use (${photo.current_use}); found ${uses.join(", ") || "none"}`,
    );
  }
  if (photo.duplicate_use_flag !== false) {
    fail(`Photo ${photo.asset_key} has a duplicate-use flag`);
  }
  for (const field of ["asset_id", "subject", "photographer", "rights_basis", "alt", "caption"]) {
    if (!photo[field]) fail(`Photo ${photo.asset_key} is missing ${field}`);
  }
}
for (const [key, uses] of photoUses) {
  if (!registeredPhotos.some((photo) => photo.asset_key === key)) {
    fail(`Unregistered editorial photo key ${key} used in ${uses.join(", ")}`);
  }
  if (uses.length > 1) fail(`Editorial photo ${key} is reused across: ${uses.join(", ")}`);
}

const redditWatermark = "san-francisco-crimson-skyline-reddit";
for (const file of routeFiles) {
  const source = await readFile(file, "utf8");
  if (source.includes(redditWatermark)) {
    fail(`Reddit-watermarked skyline derivative referenced in ${path.relative(root, file)}`);
  }
}

const publicFiles = [
  ...(await filesUnder(path.join(root, "src"))),
  ...(await filesUnder(path.join(root, "public"))),
].filter((file) => /\.(html|js|jsx|ts|tsx|json|md|svg|xml|txt)$/.test(file));

const siteChromeSource = await readFile(path.join(root, "src/components/site-chrome.tsx"), "utf8");
const rootRouteSource = await readFile(path.join(root, "src/routes/__root.tsx"), "utf8");
for (const requiredFooterLink of [
  '<Link to="/week-in-evidence">Monthly Evidence Digest</Link>',
  '<Link to="/people">Journalist Directory</Link>',
]) {
  if (!siteChromeSource.includes(requiredFooterLink)) {
    fail(`Missing permanent footer link: ${requiredFooterLink}`);
  }
}
if (/for-the-record-nu\.vercel\.app/i.test(siteChromeSource)) {
  fail("Unreviewed For-the-Record external footer destination is present");
}
if (!siteChromeSource.includes("/brand/bay-evidence-mark-transparent.svg")) {
  fail("Transparent Bay Evidence mark is not used in site chrome");
}

if (!rootRouteSource.includes("/brand/bay-evidence-mark-transparent.svg")) {
  fail("Transparent Bay Evidence favicon is not declared in root metadata");
}
if (rootRouteSource.includes('{ rel: "icon", href: "/favicon.ico"')) {
  fail("Legacy favicon.ico declaration can supersede the Bay Evidence mark");
}
for (const marker of [
  "approvedIconPaths",
  "protectBayEvidenceBrand",
  'attributeFilter: ["href"]',
]) {
  if (!rootRouteSource.includes(marker)) {
    fail(`Runtime Bay Evidence favicon protection is missing: ${marker}`);
  }
}

const imageLedgerSource = await readFile(path.join(root, "docs/IMAGE_ASSET_LEDGER.md"), "utf8");
if (imageLedgerSource.includes("\\n|")) {
  fail("Image asset ledger contains a literal escaped newline inside a table");
}

const trustCssSource = (await readFile(path.join(root, "src/trust-hardening.css"), "utf8")).replace(
  /\s+/g,
  "",
);
if (
  !trustCssSource.includes(
    "htmlbody#lovable-badge{display:none!important;visibility:hidden!important;pointer-events:none!important;opacity:0!important}",
  )
) {
  fail("High-specificity production Lovable badge suppression is missing");
}

for (const file of publicFiles) {
  const source = await readFile(file, "utf8");
  const relative = path.relative(root, file).split(path.sep).join("/");
  if (/made\s+with\s+lovable/i.test(source)) {
    fail(`Visible Lovable badge copy found in ${relative}`);
  }
  if (/href=["'][^"']*lovable\.(?:app|dev)[^"']*["']/i.test(source)) {
    fail(`Public Lovable destination found in ${relative}`);
  }
  if (/href=["']#["']/.test(source)) {
    fail(`Placeholder href found in ${relative}`);
  }
}

for (const relative of [
  "src/lib/breaking-developments.ts",
  "src/lib/home-feed.ts",
  "src/lib/news-archive.ts",
]) {
  const source = await readFile(path.join(root, relative), "utf8");
  const itemIds = [...source.matchAll(/\bid:\s*"([^"]+)"/g)].map((match) => match[1]);
  const seen = new Set();
  for (const id of itemIds) {
    if (seen.has(id)) fail(`Duplicate stable id ${id} in ${relative}`);
    seen.add(id);
  }
}

if (failures.length) {
  console.error("Editorial integrity validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(
  `Editorial integrity validation passed: ${records.length} structured records, ${registeredPhotos.length} unique public photographs, and hardened Lovable badge suppression.`,
);
