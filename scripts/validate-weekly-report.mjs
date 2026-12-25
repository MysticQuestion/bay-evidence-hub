// Checks every written weekly report ("method": "authored") before it can ship:
// sources come from the reputable-outlet list, citations resolve, and every source is used.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = async (file) => JSON.parse(await readFile(path.join(root, file), "utf8"));

const { reports } = await readJson("data/reports/weekly-syntheses.json");
const outlets = await readJson("data/reports/reputable-sources.json");
const allowedDomains = [...outlets.journalism, ...outlets.institutional];
const failures = [];

function isAllowed(url) {
  if (outlets.syndicatedUrls[url]) return true;
  const { protocol, hostname } = new URL(url);
  if (protocol !== "https:") return false;
  return (
    outlets.allowedSuffixes.some((suffix) => hostname.endsWith(suffix)) ||
    allowedDomains.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`))
  );
}

const citedNumbers = (text) =>
  [...text.matchAll(/\[(\d+(?:,\s*\d+)*)\]/g)].flatMap((m) => m[1].split(",").map(Number));

const numbers = reports.map((report) => report.number);
if (new Set(numbers).size !== numbers.length) failures.push("Two weekly reports share a number");

const authored = reports.filter((report) => report.method === "authored");
for (const report of authored) {
  const fail = (message) => failures.push(`${report.slug}: ${message}`);
  const cited = new Set();

  const days = (Date.parse(report.publishedDate) - Date.parse(report.windowStart)) / 86_400_000;
  if (days !== 6) fail("windowStart to publishedDate must cover exactly seven days");

  for (const source of report.sources) {
    if (!isAllowed(source.url)) fail(`source is not on the reputable list: ${source.url}`);
  }
  for (const section of report.sections) {
    const isAnalysis = section.paragraphs[0].startsWith("This is our analysis.");
    if (!isAnalysis && !section.paragraphs.some((p) => citedNumbers(p).length > 0)) {
      fail(`section has no citation: ${section.heading}`);
    }
  }
  const texts = [
    ...report.sections.flatMap((section) => section.paragraphs),
    ...report.keyFigures.map((figure) => figure.note),
    ...report.claims.map((claim) => claim.basis),
  ];
  for (const n of texts.flatMap(citedNumbers)) {
    if (n < 1 || n > report.sources.length) fail(`citation [${n}] has no source`);
    cited.add(n);
  }
  report.sources.forEach((source, index) => {
    if (!cited.has(index + 1)) fail(`source ${index + 1} is never cited: ${source.title}`);
  });
  for (const claim of report.claims) {
    if (claim.label !== "UNVERIFIED" && citedNumbers(claim.basis).length === 0) {
      fail(`claim has no citation: ${claim.claim}`);
    }
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`Weekly report check passed for ${authored.length} written report(s).`);
