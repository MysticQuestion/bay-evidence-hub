import { readFile } from "node:fs/promises";

const sourcePath = "src/lib/data/pit-counts.ts";
const provenancePath = "data/provenance/hud-pit-2007-2024-bay-area.json";
const source = await readFile(sourcePath, "utf8");

const propertyString = (block, name) => {
  const match = block.match(new RegExp(`${name}:\\s*"([^"]+)"`));
  return match?.[1];
};

const propertyNumber = (block, name) => {
  const match = block.match(new RegExp(`${name}:\\s*(\\d+)`));
  return match ? Number(match[1]) : undefined;
};

function validateLegacyRows(sourceText) {
  const errors = [];
  const warnings = [];
  const keys = new Set();
  const rowPattern =
    /\{\s*county:\s*"([^"]+)",[\s\S]*?year:\s*(\d+),[\s\S]*?sheltered:\s*(\d+),[\s\S]*?unsheltered:\s*(\d+),[\s\S]*?total:\s*(\d+),[\s\S]*?sourceUrl:\s*"([^"]+)"[\s\S]*?\}/g;
  const rows = [...sourceText.matchAll(rowPattern)].map((match) => ({
    county: match[1],
    year: Number(match[2]),
    sheltered: Number(match[3]),
    unsheltered: Number(match[4]),
    total: Number(match[5]),
    sourceUrl: match[6],
  }));

  if (rows.length === 0) {
    errors.push("No PIT rows were parsed. Validator cannot confirm data integrity.");
  }

  for (const row of rows) {
    const key = `${row.county}:${row.year}`;

    if (keys.has(key)) errors.push(`${key}: duplicate county-year record.`);
    keys.add(key);

    const componentSum = row.sheltered + row.unsheltered;
    if (componentSum !== row.total) {
      warnings.push(
        `${key}: sheltered (${row.sheltered}) + unsheltered (${row.unsheltered}) = ${componentSum}, while total is ${row.total}. Confirm source category definitions.`,
      );
    }

    if (!Number.isInteger(row.year) || row.year < 2000 || row.year > new Date().getUTCFullYear()) {
      errors.push(`${key}: implausible year.`);
    }

    if (![row.sheltered, row.unsheltered, row.total].every(Number.isInteger)) {
      errors.push(`${key}: count values must be integers.`);
    }

    if (![row.sheltered, row.unsheltered, row.total].every((value) => value >= 0)) {
      errors.push(`${key}: count values must be non-negative.`);
    }

    if (row.total < Math.max(row.sheltered, row.unsheltered)) {
      errors.push(`${key}: total cannot be less than either component.`);
    }

    try {
      const url = new URL(row.sourceUrl);
      if (url.protocol !== "https:") warnings.push(`${key}: source URL is not HTTPS.`);
    } catch {
      errors.push(`${key}: invalid source URL.`);
    }
  }

  const latestYear = rows.length ? Math.max(...rows.map((row) => row.year)) : undefined;
  const currentYear = new Date().getUTCFullYear();
  if (latestYear !== undefined && currentYear - latestYear > 1) {
    warnings.push(
      `Latest PIT year in code is ${latestYear}; current year is ${currentYear}. Confirm whether a newer official release exists.`,
    );
  }

  return {
    errors,
    warnings,
    summary: [
      `Parsed ${rows.length} PIT records using the legacy county-source schema.`,
      latestYear === undefined
        ? "Latest year represented: unavailable."
        : `Latest year represented: ${latestYear}.`,
    ],
    successMessage: "PIT arithmetic and record integrity checks passed.",
    warningHeading: "Warnings:",
  };
}

async function validateStandardizedRows(sourceText, arrayMatch) {
  const errors = [];
  const warnings = [];
  const keys = new Set();

  let provenance;
  try {
    provenance = JSON.parse(await readFile(provenancePath, "utf8"));
  } catch (error) {
    errors.push(
      `HUD provenance file could not be read or parsed: ${error instanceof Error ? error.message : String(error)}.`,
    );
    provenance = { source: "", records: [] };
  }

  const rows = [...arrayMatch[1].matchAll(/\{([\s\S]*?)\}/g)].map((match) => {
    const block = match[1];
    return {
      county: propertyString(block, "county"),
      cocCode: propertyString(block, "cocCode"),
      year: propertyNumber(block, "year"),
      countType: propertyString(block, "countType"),
      emergencyShelter: propertyNumber(block, "emergencyShelter"),
      transitionalHousing: propertyNumber(block, "transitionalHousing"),
      safeHaven: propertyNumber(block, "safeHaven"),
      sheltered: propertyNumber(block, "sheltered"),
      unsheltered: propertyNumber(block, "unsheltered"),
      total: propertyNumber(block, "total"),
    };
  });

  const officialRows = Array.isArray(provenance.records)
    ? provenance.records.map((row) => ({
        cocCode: row["CoC Number"],
        year: row.year,
        countType: row["Count Types"],
        emergencyShelter: row["Sheltered ES Homeless"],
        transitionalHousing: row["Sheltered TH Homeless"],
        safeHaven: row["Sheltered SH Homeless"],
        sheltered: row["Sheltered Total Homeless"],
        unsheltered: row["Unsheltered Homeless"],
        total: row["Overall Homeless"],
      }))
    : [];

  const expectedCountyByCoc = {
    "CA-500": "Santa Clara",
    "CA-501": "San Francisco",
    "CA-502": "Alameda",
    "CA-504": "Sonoma",
    "CA-505": "Contra Costa",
    "CA-507": "Marin",
    "CA-512": "San Mateo",
    "CA-517": "Napa",
    "CA-518": "Solano",
  };
  const expectedYears = [2017, 2019, 2022, 2024];
  const numericFields = [
    "emergencyShelter",
    "transitionalHousing",
    "safeHaven",
    "sheltered",
    "unsheltered",
    "total",
  ];

  if (rows.length !== 36) errors.push(`Expected 36 PIT records; parsed ${rows.length}.`);
  if (officialRows.length !== 36) {
    errors.push(`Expected 36 official HUD provenance records; found ${officialRows.length}.`);
  }

  const officialByKey = new Map(officialRows.map((row) => [`${row.cocCode}:${row.year}`, row]));

  for (const row of rows) {
    const key = `${row.cocCode}:${row.year}`;

    if (keys.has(key)) errors.push(`${key}: duplicate CoC-year record.`);
    keys.add(key);

    if (!expectedCountyByCoc[row.cocCode]) {
      errors.push(`${key}: unsupported CoC code.`);
    } else if (row.county !== expectedCountyByCoc[row.cocCode]) {
      errors.push(
        `${key}: county label "${row.county}" does not match "${expectedCountyByCoc[row.cocCode]}".`,
      );
    }

    if (!expectedYears.includes(row.year)) errors.push(`${key}: unexpected comparison year.`);

    if (numericFields.some((field) => !Number.isInteger(row[field]))) {
      errors.push(`${key}: every count field must be an integer.`);
    } else if (numericFields.some((field) => row[field] < 0)) {
      errors.push(`${key}: count fields must be non-negative.`);
    }

    const shelteredComponentSum = row.emergencyShelter + row.transitionalHousing + row.safeHaven;
    if (shelteredComponentSum !== row.sheltered) {
      errors.push(
        `${key}: ES + TH + SH = ${shelteredComponentSum}, but sheltered is ${row.sheltered}.`,
      );
    }

    if (row.sheltered + row.unsheltered !== row.total) {
      errors.push(
        `${key}: sheltered + unsheltered = ${row.sheltered + row.unsheltered}, but total is ${row.total}.`,
      );
    }

    const official = officialByKey.get(key);
    if (!official) {
      errors.push(`${key}: no matching HUD workbook record.`);
      continue;
    }

    for (const field of ["countType", ...numericFields]) {
      if (row[field] !== official[field]) {
        errors.push(
          `${key}: ${field} is ${JSON.stringify(row[field])}; HUD workbook records ${JSON.stringify(official[field])}.`,
        );
      }
    }

    if (row.countType !== "Sheltered and Unsheltered Count") {
      warnings.push(
        `${key}: HUD marks this as "${row.countType}". Its unsheltered value must not be represented as a newly enumerated full unsheltered count.`,
      );
    }
  }

  for (const cocCode of Object.keys(expectedCountyByCoc)) {
    for (const year of expectedYears) {
      const key = `${cocCode}:${year}`;
      if (!keys.has(key)) errors.push(`${key}: required comparison row is missing.`);
    }
  }

  const reportTemplate =
    "https://files.hudexchange.info/reports/published/CoC_PopSub_CoC_${cocCode}-${year}_CA_${year}.pdf";
  if (!sourceText.includes(reportTemplate)) {
    errors.push("HUD per-CoC report URL template is missing or has changed.");
  }
  if (typeof provenance.source !== "string" || !sourceText.includes(provenance.source)) {
    errors.push("HUD workbook source URL is missing from the data module.");
  }

  return {
    errors,
    warnings,
    summary: [
      `Parsed ${rows.length} standardized PIT records.`,
      `Compared against ${officialRows.length} HUD workbook records.`,
      `Years represented: ${expectedYears.join(", ")}.`,
      `CoCs represented: ${Object.keys(expectedCountyByCoc).join(", ")}.`,
    ],
    successMessage:
      "PIT arithmetic, CoC geography, count-type flags, and HUD provenance checks passed.",
    warningHeading: "Methodology warnings:",
  };
}

const standardizedArrayMatch = source.match(
  /const records:\s*Omit<PitRow,\s*"sourceUrl">\[\]\s*=\s*\[([\s\S]*?)\n\];/,
);
const result = standardizedArrayMatch
  ? await validateStandardizedRows(source, standardizedArrayMatch)
  : validateLegacyRows(source);

for (const line of result.summary) console.log(line);

if (result.warnings.length) {
  console.warn(`\n${result.warningHeading}`);
  for (const warning of result.warnings) console.warn(`- ${warning}`);
}

if (result.errors.length) {
  console.error(`\nData integrity errors (${result.errors.length}):`);
  for (const error of result.errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(result.successMessage);
