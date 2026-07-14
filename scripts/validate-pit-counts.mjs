import { readFile } from "node:fs/promises";

const sourcePath = "src/lib/data/pit-counts.ts";
const provenancePath = "data/provenance/hud-pit-2007-2024-bay-area.json";
const [source, provenanceText] = await Promise.all([
  readFile(sourcePath, "utf8"),
  readFile(provenancePath, "utf8"),
]);

const arrayMatch = source.match(
  /const records:\s*Omit<PitRow,\s*"sourceUrl">\[\]\s*=\s*\[([\s\S]*?)\n\];/,
);
if (!arrayMatch) {
  console.error("PIT record array could not be located.");
  process.exit(1);
}

const propertyString = (block, name) => {
  const match = block.match(new RegExp(`${name}:\\s*"([^"]+)"`));
  return match?.[1];
};
const propertyNumber = (block, name) => {
  const match = block.match(new RegExp(`${name}:\\s*(\\d+)`));
  return match ? Number(match[1]) : undefined;
};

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

const provenance = JSON.parse(provenanceText);
const officialRows = provenance.records.map((row) => ({
  cocCode: row["CoC Number"],
  year: row.year,
  countType: row["Count Types"],
  emergencyShelter: row["Sheltered ES Homeless"],
  transitionalHousing: row["Sheltered TH Homeless"],
  safeHaven: row["Sheltered SH Homeless"],
  sheltered: row["Sheltered Total Homeless"],
  unsheltered: row["Unsheltered Homeless"],
  total: row["Overall Homeless"],
}));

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
const errors = [];
const warnings = [];
const keys = new Set();

if (rows.length !== 36) {
  errors.push(`Expected 36 PIT records; parsed ${rows.length}.`);
}
if (officialRows.length !== 36) {
  errors.push(`Expected 36 official HUD provenance records; found ${officialRows.length}.`);
}

const officialByKey = new Map(
  officialRows.map((row) => [`${row.cocCode}:${row.year}`, row]),
);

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

  if (!expectedYears.includes(row.year)) {
    errors.push(`${key}: unexpected comparison year.`);
  }

  if (numericFields.some((field) => !Number.isInteger(row[field]))) {
    errors.push(`${key}: every count field must be an integer.`);
  } else if (numericFields.some((field) => row[field] < 0)) {
    errors.push(`${key}: count fields must be non-negative.`);
  }

  const shelteredComponentSum =
    row.emergencyShelter + row.transitionalHousing + row.safeHaven;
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
if (!source.includes(reportTemplate)) {
  errors.push("HUD per-CoC report URL template is missing or has changed.");
}
if (!source.includes(provenance.source)) {
  errors.push("HUD workbook source URL is missing from the data module.");
}

console.log(`Parsed ${rows.length} standardized PIT records.`);
console.log(`Compared against ${officialRows.length} HUD workbook records.`);
console.log(`Years represented: ${expectedYears.join(", ")}.`);
console.log(`CoCs represented: ${Object.keys(expectedCountyByCoc).join(", ")}.`);

if (warnings.length) {
  console.warn("\nMethodology warnings:");
  for (const warning of warnings) console.warn(`- ${warning}`);
}

if (errors.length) {
  console.error(`\nData integrity errors (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  "PIT arithmetic, CoC geography, count-type flags, and HUD provenance checks passed.",
);
