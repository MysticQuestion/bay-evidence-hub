import { readFile } from "node:fs/promises";

const sourcePath = "src/lib/data/pit-counts.ts";
const source = await readFile(sourcePath, "utf8");

const rowPattern =
  /\{\s*county:\s*"([^"]+)",[\s\S]*?year:\s*(\d+),[\s\S]*?sheltered:\s*(\d+),[\s\S]*?unsheltered:\s*(\d+),[\s\S]*?total:\s*(\d+),[\s\S]*?sourceUrl:\s*"([^"]+)"[\s\S]*?\}/g;
const rows = [...source.matchAll(rowPattern)].map((match) => ({
  county: match[1],
  year: Number(match[2]),
  sheltered: Number(match[3]),
  unsheltered: Number(match[4]),
  total: Number(match[5]),
  sourceUrl: match[6],
}));

if (rows.length === 0) {
  console.error("No PIT rows were parsed. Validator cannot confirm data integrity.");
  process.exit(1);
}

const errors = [];
const warnings = [];
const keys = new Set();

for (const row of rows) {
  const key = `${row.county}:${row.year}`;

  if (keys.has(key)) {
    errors.push(`${key}: duplicate county-year record`);
  }
  keys.add(key);

  const componentSum = row.sheltered + row.unsheltered;
  if (componentSum !== row.total) {
    warnings.push(
      `${key}: sheltered (${row.sheltered}) + unsheltered (${row.unsheltered}) = ${componentSum}, while total is ${row.total}. Confirm source category definitions.`,
    );
  }

  if (!Number.isInteger(row.year) || row.year < 2000 || row.year > new Date().getUTCFullYear()) {
    errors.push(`${key}: implausible year`);
  }

  if (![row.sheltered, row.unsheltered, row.total].every(Number.isInteger)) {
    errors.push(`${key}: count values must be integers`);
  }

  if (![row.sheltered, row.unsheltered, row.total].every((value) => value >= 0)) {
    errors.push(`${key}: count values must be non-negative`);
  }

  if (row.total < Math.max(row.sheltered, row.unsheltered)) {
    errors.push(`${key}: total cannot be less than either component`);
  }

  try {
    const url = new URL(row.sourceUrl);
    if (url.protocol !== "https:") {
      warnings.push(`${key}: source URL is not HTTPS`);
    }
  } catch {
    errors.push(`${key}: invalid source URL`);
  }
}

const latestYear = Math.max(...rows.map((row) => row.year));
const currentYear = new Date().getUTCFullYear();
if (currentYear - latestYear > 1) {
  warnings.push(
    `Latest PIT year in code is ${latestYear}; current year is ${currentYear}. Confirm whether a newer official release exists.`,
  );
}

console.log(`Parsed ${rows.length} PIT records.`);
console.log(`Latest year represented: ${latestYear}.`);

if (warnings.length) {
  console.warn("\nWarnings:");
  for (const warning of warnings) console.warn(`- ${warning}`);
}

if (errors.length) {
  console.error(`\nData integrity errors (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("PIT arithmetic and record integrity checks passed.");
