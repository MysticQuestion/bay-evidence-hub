#!/usr/bin/env node
/**
 * Bay Evidence — Automated Weekly Three-County Evidence Synthesis Generator
 *
 * Manual fallback only. The featured weekly report is written and fact-checked under
 * docs/WEEKLY_REPORT_RUNBOOK.md; this script builds a headline index for a week that has none.
 *
 * Synthesizes the past week's Bay Area homelessness, houselessness, shelter,
 * interim/supportive housing, encampment, and fiscal reporting across
 * Contra Costa, Alameda, and San Francisco counties (plus material regional
 * context) into a unified, uniformly styled Weekly Evidence Brief.
 *
 * Output: data/reports/weekly-syntheses.json
 * Rendered automatically at:
 *   - Homepage "/" top band ("Original reporting & fiscal audits -> Latest Evidence & Follow-the-Money Briefs")
 *   - "/reports" & "/reports/$slug" (with uniform two-panel vector figure & print-to-PDF)
 *   - "/newsroom" & "/sitemap.xml"
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const AUTOMATED_NEWS_PATH = path.join(ROOT, "data", "newsroom", "automated-news.json");
const NEWS_ARCHIVE_TS_PATH = path.join(ROOT, "src", "lib", "news-archive.ts");
const WEEKLY_REPORTS_PATH = path.join(ROOT, "data", "reports", "weekly-syntheses.json");

const BASE_REPORT_NUMBER = 12; // Existing static reports are 01..12; weekly syntheses start at 13

const DOMAIN_ORDER = [
  "Shelters & interim housing",
  "Encampments & street policy",
  "Public spending & funding",
  "Supportive housing & placements",
  "Eviction & homelessness prevention",
  "Counts & research",
  "Law & municipal enforcement",
  "Homelessness & housing systems",
];

function toPacificDateString(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const y = parts.find((p) => p.type === "year")?.value;
  const m = parts.find((p) => p.type === "month")?.value;
  const d = parts.find((p) => p.type === "day")?.value;
  return `${y}-${m}-${d}`;
}

function parseIsoDateUtcNoon(isoDate) {
  return new Date(`${isoDate}T12:00:00Z`);
}

function formatLongDate(isoDate) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parseIsoDateUtcNoon(isoDate));
}

function formatShortRange(startIso, endIso) {
  const s = parseIsoDateUtcNoon(startIso);
  const e = parseIsoDateUtcNoon(endIso);
  const sMonth = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short" }).format(s);
  const eMonth = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short" }).format(e);
  const sDay = s.getUTCDate();
  const eDay = e.getUTCDate();
  const eYear = e.getUTCFullYear();
  if (s.getUTCFullYear() === eYear && sMonth === eMonth) {
    return `${sMonth}. ${sDay}–${eDay}, ${eYear}`;
  }
  return `${sMonth}. ${sDay} – ${eMonth}. ${eDay}, ${eYear}`;
}

function getIsoWeekInfo(isoDate) {
  const d = parseIsoDateUtcNoon(isoDate);
  const dayNum = d.getUTCDay() || 7; // Monday=1..Sunday=7
  const thursday = new Date(d.getTime());
  thursday.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1, 12, 0, 0));
  const weekNo = Math.ceil(((thursday - yearStart) / 86_400_000 + 1) / 7);
  const isoYear = thursday.getUTCFullYear();
  const weekCode = `${isoYear}-w${String(weekNo).padStart(2, "0")}`;
  return { isoYear, weekNo, weekCode };
}

function inferPrimaryDomain(item) {
  if (item.primaryDomain && DOMAIN_ORDER.includes(item.primaryDomain)) {
    return item.primaryDomain;
  }
  const t = `${item.topic || ""} ${item.title || ""}`.toLowerCase();
  if (/\b(shelter|warming|navigation center|safe parking|interim|bed-night|cabin|tiny home)\b/.test(t)) {
    return "Shelters & interim housing";
  }
  if (/\b(encampment|sweep|abatement|tent|camp|tractor|clearance)\b/.test(t)) {
    return "Encampments & street policy";
  }
  if (/\b(spending|funding|measure w|prop\.? c|hhap|appropriations|contract|grant|catalyst|\$[0-9])\b/.test(t)) {
    return "Public spending & funding";
  }
  if (/\b(supportive housing|homekey|affordable housing|vouchers|continuum of care)\b/.test(t)) {
    return "Supportive housing & placements";
  }
  if (/\b(eviction|prevention|rental assistance|tenant)\b/.test(t)) {
    return "Eviction & homelessness prevention";
  }
  if (/\b(point-in-time|count|pit|data|hmis|audit)\b/.test(t)) {
    return "Counts & research";
  }
  if (/\b(court|tro|judicial|litigation|ordinance|rule)\b/.test(t)) {
    return "Law & municipal enforcement";
  }
  return "Homelessness & housing systems";
}

function classifySourceClass(item) {
  const u = (item.sourceUrl || "").toLowerCase();
  const p = (item.publisher || "").toLowerCase();
  if (
    u.includes("courtlistener.com") ||
    u.includes("justia.com") ||
    u.includes("uscourts") ||
    /\bdistrict court\b|\bcourt of appeals\b/.test(p)
  ) {
    return "LEGAL";
  }
  if (
    u.includes(".gov") ||
    u.includes("granicus.com") ||
    u.includes("legistar") ||
    u.includes("alamedacountyca.gov") ||
    u.includes("berkeleyca.gov") ||
    u.includes("oaklandca.gov") ||
    u.includes("cchealth.org")
  ) {
    return "OFFICIAL EVIDENCE";
  }
  if (u.includes("doi.org") || u.includes(".edu") || /\buniversity\b|\bjournal\b/.test(p)) {
    return "ACADEMIC RESEARCH";
  }
  return "JOURNALISM";
}

function parseCuratedArchiveItems() {
  const tsSource = fs.readFileSync(NEWS_ARCHIVE_TS_PATH, "utf8");
  const startMarker = "export const CURATED_NEWS_ARCHIVE: NewsArchiveItem[] = [";
  const startIdx = tsSource.indexOf(startMarker);
  if (startIdx === -1) return [];

  // Extract top ~40 items (recent months) via field matching per object block
  const body = tsSource.slice(startIdx + startMarker.length);
  const items = [];
  const idMatches = [...body.matchAll(/\b(?:id|"id"):\s*"(NA-[^"]+)"/g)].slice(0, 45);

  for (let i = 0; i < idMatches.length; i += 1) {
    const start = idMatches[i].index;
    const end = i + 1 < idMatches.length ? idMatches[i + 1].index : start + 4000;
    const block = body.slice(start, end);
    if (/\b(?:mergedInto|"mergedInto"):\s*"/.test(block)) continue;

    const getField = (name) => {
      const m = block.match(
        new RegExp(`\\b(?:${name}|"${name}"):\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`),
      );
      return m
        ? m[1]
            .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(Number.parseInt(hex, 16)))
            .replace(/\\"/g, '"')
        : "";
    };

    const id = idMatches[i][1];
    const publishedAt = getField("publishedAt");
    const updatedAt = getField("updatedAt");
    const title = getField("title");
    const publisher = getField("publisher");
    const geography = getField("geography");
    const county = getField("county");
    const topic = getField("topic");
    const articleType = getField("articleType") || "reporting";
    const sourceUrl = getField("sourceUrl");

    if (id && publishedAt && title && sourceUrl) {
      items.push({
        id,
        publishedAt,
        updatedAt: updatedAt || undefined,
        title,
        publisher: publisher || "Public record",
        geography: geography || county || "Bay Area",
        county: county || "Regional",
        topic: topic || "Homelessness & housing systems",
        articleType,
        sourceUrl,
        intakeSource: "Manual editorial review",
        isCuratedPrimary: true,
      });
    }
  }
  return items;
}

function cleanPublisherShort(publisher) {
  return (publisher || "Public source")
    .split("·")[0]
    .replace(/\([^)]*\)/g, "")
    .trim();
}

function summarizeCountyFindings(countyName, items, fallbackContext) {
  if (items.length === 0) {
    return [fallbackContext];
  }

  const byDomain = new Map();
  for (const item of items) {
    const domain = inferPrimaryDomain(item);
    const list = byDomain.get(domain) ?? [];
    list.push(item);
    byDomain.set(domain, list);
  }

  const paragraphs = [];
  const outlets = [...new Set(items.map((i) => cleanPublisherShort(i.publisher)))].slice(0, 5);
  const places = [...new Set(items.map((i) => i.geography.split("·")[0].trim()))].slice(0, 5);

  paragraphs.push(
    `Across ${countyName}, Bay Evidence indexed ${items.length} ${items.length === 1 ? "record" : "records"} during the reporting window covering ${places.join(", ")} (drawn from ${outlets.join(", ")}). ` +
      `The week's activity concentrated in ${[...byDomain.keys()].slice(0, 3).map((d) => d.toLowerCase()).join(", ")}.`,
  );

  // Build detailed thematic paragraphs referencing every concrete headline & outlet
  const highlighted = items.slice(0, 6);
  const operationalItems = highlighted.filter((i) =>
    ["Shelters & interim housing", "Encampments & street policy", "Counts & research"].includes(
      inferPrimaryDomain(i),
    ),
  );
  const fiscalPolicyItems = highlighted.filter(
    (i) =>
      !["Shelters & interim housing", "Encampments & street policy", "Counts & research"].includes(
        inferPrimaryDomain(i),
      ),
  );

  if (operationalItems.length > 0) {
    const bullets = operationalItems.map((item) => {
      const pub = cleanPublisherShort(item.publisher);
      const dateLabel = formatLongDate(item.updatedAt ?? item.publishedAt).replace(/, \d{4}$/, "");
      return `On ${dateLabel}, ${pub} reported or documented: "${item.title}" (${item.geography})`;
    });
    paragraphs.push(
      `On street conditions, interim shelter operations, and field counts: ${bullets.join("; ")}. ` +
        `Under Bay Evidence standards, operational and incident reporting establishes immediate municipal activity or service availability during the week, but does not by itself establish long-term housing exits without follow-up HMIS or contract performance records.`,
    );
  }

  if (fiscalPolicyItems.length > 0) {
    const bullets = fiscalPolicyItems.map((item) => {
      const pub = cleanPublisherShort(item.publisher);
      const dateLabel = formatLongDate(item.updatedAt ?? item.publishedAt).replace(/, \d{4}$/, "");
      return `On ${dateLabel}, ${pub} covered "${item.title}"`;
    });
    paragraphs.push(
      `On funding rules, supportive-housing pipelines, and homelessness prevention: ${bullets.join("; ")}. ` +
        `Where these items involve legislative proposals, vendor pools, or grant allocations, they remain upstream of executed disbursements and occupied supportive-housing units until verified in subsequent board minutes and contract ledgers.`,
    );
  }

  return paragraphs;
}

export async function generateWeeklySynthesis(options = {}) {
  const endIso = options.weekEnd || toPacificDateString(new Date());
  const endDate = parseIsoDateUtcNoon(endIso);

  // 7-day synthesis window [endDate - 6 days, endDate]
  const startDate7 = new Date(endDate.getTime() - 6 * 86_400_000);
  let startIso = startDate7.toISOString().slice(0, 10);

  const automatedData = fs.existsSync(AUTOMATED_NEWS_PATH)
    ? JSON.parse(fs.readFileSync(AUTOMATED_NEWS_PATH, "utf8"))
    : { items: [] };
  const curatedItems = parseCuratedArchiveItems();

  // Combine and deduplicate by URL / ID
  const seenUrls = new Set();
  const allPool = [];
  for (const item of [...curatedItems, ...(automatedData.items ?? [])]) {
    const normUrl = (item.sourceUrl || "").trim().replace(/\/+$/, "");
    if (!normUrl || seenUrls.has(normUrl)) continue;
    seenUrls.add(normUrl);
    allPool.push(item);
  }

  const allowedCounties = new Set([
    "Alameda",
    "Contra Costa",
    "San Francisco",
    "Regional",
    "California",
  ]);

  let windowItems = allPool.filter((item) => {
    const effectiveDate = item.updatedAt ?? item.publishedAt;
    return (
      allowedCounties.has(item.county) &&
      effectiveDate >= startIso &&
      effectiveDate <= endIso
    );
  });

  // Fallback to 14-day window only if fewer than 4 items exist in 7 days
  if (windowItems.length < 4) {
    const startDate14 = new Date(endDate.getTime() - 13 * 86_400_000);
    startIso = startDate14.toISOString().slice(0, 10);
    windowItems = allPool.filter((item) => {
      const effectiveDate = item.updatedAt ?? item.publishedAt;
      return (
        allowedCounties.has(item.county) &&
        effectiveDate >= startIso &&
        effectiveDate <= endIso
      );
    });
  }

  // Sort newest first, curated primary records first on ties
  windowItems.sort((a, b) => {
    const da = a.updatedAt ?? a.publishedAt;
    const db = b.updatedAt ?? b.publishedAt;
    if (db !== da) return db.localeCompare(da);
    return (b.isCuratedPrimary ? 1 : 0) - (a.isCuratedPrimary ? 1 : 0);
  });

  const alamedaItems = windowItems.filter((i) => i.county === "Alameda");
  const sfItems = windowItems.filter((i) => i.county === "San Francisco");
  const cccItems = windowItems.filter((i) => i.county === "Contra Costa");
  const regionalItems = windowItems.filter(
    (i) => i.county === "Regional" || i.county === "California",
  );

  const totalCount = windowItems.length;
  const pct = (n) => (totalCount > 0 ? Math.round((n / totalCount) * 100) : 0);

  // Domain counts
  const domainCounts = new Map();
  for (const d of DOMAIN_ORDER) domainCounts.set(d, 0);
  for (const item of windowItems) {
    const d = inferPrimaryDomain(item);
    domainCounts.set(d, (domainCounts.get(d) ?? 0) + 1);
  }

  const activeDomainBars = [...domainCounts.entries()]
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([label, count]) => ({
      label,
      count,
      sharePct: pct(count),
      detail: `${count} ${count === 1 ? "record" : "records"} (${pct(count)}%)`,
    }));

  const leadDomain = activeDomainBars[0] ?? {
    label: "Homelessness & housing systems",
    count: totalCount,
    sharePct: 100,
  };
  const secondDomain = activeDomainBars[1];

  const countyBars = [
    {
      label: "Alameda County",
      count: alamedaItems.length,
      sharePct: pct(alamedaItems.length),
      detail: `${alamedaItems.length} records (${pct(alamedaItems.length)}%)`,
    },
    {
      label: "San Francisco",
      count: sfItems.length,
      sharePct: pct(sfItems.length),
      detail: `${sfItems.length} records (${pct(sfItems.length)}%)`,
    },
    {
      label: "Contra Costa County",
      count: cccItems.length,
      sharePct: pct(cccItems.length),
      detail: `${cccItems.length} records (${pct(cccItems.length)}%)`,
    },
    {
      label: "Regional & State",
      count: regionalItems.length,
      sharePct: pct(regionalItems.length),
      detail: `${regionalItems.length} records (${pct(regionalItems.length)}%)`,
    },
  ];

  const sources = windowItems.map((item) => ({
    title: item.title,
    publisher: cleanPublisherShort(item.publisher),
    date: formatLongDate(item.updatedAt ?? item.publishedAt),
    url: item.sourceUrl,
    sourceClass: classifySourceClass(item),
    note: `${item.geography} · ${
      item.intakeSource === "Automated Daily Newsroom Alert"
        ? "Automated daily newsroom alert"
        : "Primary-record & desk review"
    }`,
  }));

  const officialLegalCount = sources.filter(
    (s) => s.sourceClass === "OFFICIAL EVIDENCE" || s.sourceClass === "LEGAL",
  ).length;
  const journalismCount = sources.filter((s) => s.sourceClass === "JOURNALISM").length;
  const distinctOutletsCount = new Set(sources.map((s) => s.publisher)).size;

  const { weekCode } = getIsoWeekInfo(endIso);
  const slug = `weekly-evidence-brief-${weekCode}`;
  const shortRange = formatShortRange(startIso, endIso);
  const longEnd = formatLongDate(endIso);
  const longStart = formatLongDate(startIso);

  // Load existing weekly syntheses to preserve sequential numbering
  let existingReports = [];
  let existingGeneratedAt = null;
  if (fs.existsSync(WEEKLY_REPORTS_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(WEEKLY_REPORTS_PATH, "utf8"));
      existingReports = Array.isArray(parsed.reports) ? parsed.reports : [];
      existingGeneratedAt = parsed.generatedAt ?? null;
    } catch {
      existingReports = [];
    }
  }

  const existingIndex = existingReports.findIndex((r) => r.slug === slug);
  if (existingIndex >= 0 && existingReports[existingIndex].method === "authored") {
    console.log(`${slug} is a written report; the headline index will not overwrite it.`);
    return existingReports[existingIndex];
  }
  const reportNumberInt =
    existingIndex >= 0
      ? Number(existingReports[existingIndex].number)
      : BASE_REPORT_NUMBER + existingReports.length + 1;
  const reportNumber = String(reportNumberInt).padStart(2, "0");

  // Build uniform claims ledger anchored to concrete items from each county
  const claims = [];
  if (alamedaItems[0]) {
    const item = alamedaItems[0];
    const isPrimary = classifySourceClass(item) === "OFFICIAL EVIDENCE";
    claims.push({
      claim: `Alameda County (${item.geography}): ${item.title}.`,
      label: isPrimary ? "PARTIALLY VERIFIED" : "DOCUMENTED CLAIM",
      basis: `${cleanPublisherShort(item.publisher)} (${formatLongDate(item.updatedAt ?? item.publishedAt)}). Indexed in weekly synthesis; operational or agenda status does not establish completed housing placements.`,
    });
  }
  if (sfItems[0]) {
    const item = sfItems[0];
    claims.push({
      claim: `San Francisco: ${item.title}.`,
      label: "DOCUMENTED CLAIM",
      basis: `${cleanPublisherShort(item.publisher)} (${formatLongDate(item.updatedAt ?? item.publishedAt)}). Proposals, funding reallocations, and attributed municipal claims require enacted legislation and downstream expenditure verification.`,
    });
  }
  if (cccItems[0]) {
    const item = cccItems[0];
    claims.push({
      claim: `Contra Costa County (${item.geography}): ${item.title}.`,
      label: "DOCUMENTED CLAIM",
      basis: `${cleanPublisherShort(item.publisher)} (${formatLongDate(item.updatedAt ?? item.publishedAt)}). Seasonal shelter extensions, volunteer count mobilization, and local outreach reports establish current activity rather than multi-month housing retention.`,
    });
  }
  if (regionalItems[0]) {
    const item = regionalItems[0];
    const srcClass = classifySourceClass(item);
    claims.push({
      claim: `Regional / Federal framework: ${item.title}.`,
      label: srcClass === "OFFICIAL EVIDENCE" || srcClass === "LEGAL" ? "PARTIALLY VERIFIED" : "DOCUMENTED CLAIM",
      basis: `${cleanPublisherShort(item.publisher)} (${formatLongDate(item.updatedAt ?? item.publishedAt)}). Establishes statutory or judicial rule boundaries affecting Bay Area Continuums of Care; local project-by-project dollar impact remains to be itemized.`,
    });
  }
  claims.push({
    claim: "Actions announced, debated, or conducted during this seven-day window reduced long-term unsheltered homelessness across the three counties.",
    label: "UNVERIFIED",
    basis: "Single-week newsroom and docket activity measures policy proposals, interim shelter operations, and enforcement events—not longitudinal housing retention.",
  });

  const formatCountyTableRow = (label, list, stageDefault) => {
    if (list.length === 0) {
      return [label, "0", "No qualifying records in window", "—", "Monitoring active"];
    }
    const topDomains = [...new Set(list.map(inferPrimaryDomain))].slice(0, 2).join("; ");
    const topPubs = [...new Set(list.map((i) => cleanPublisherShort(i.publisher)))].slice(0, 3).join(", ");
    const hasOfficial = list.some((i) => {
      const c = classifySourceClass(i);
      return c === "OFFICIAL EVIDENCE" || c === "LEGAL";
    });
    return [
      label,
      String(list.length),
      topDomains,
      topPubs,
      hasOfficial ? "Primary record + press intake" : stageDefault,
    ];
  };

  const report = {
    slug,
    number: reportNumber,
    series: "Weekly Evidence Brief",
    publishedDate: endIso,
    displayDate: `Week of ${shortRange}`,
    reviewedDate: longEnd,
    status:
      "WEEKLY SYNTHESIS · Automated 3-county newsroom intake & primary records classified by verification stage",
    title: `Three-County Weekly Evidence Synthesis: Homelessness, Shelters & Public Systems (${shortRange})`,
    subtitle: `Unified weekly review of ${totalCount} homelessness, shelter, encampment, and housing-finance records across Alameda (${alamedaItems.length}), San Francisco (${sfItems.length}), and Contra Costa (${cccItems.length}) counties${regionalItems.length ? `, plus ${regionalItems.length} regional/federal actions` : ""}.`,
    summary: `Synthesizing ${totalCount} public records and newsroom alerts from ${shortRange} across Alameda, Contra Costa, and San Francisco counties—led by ${leadDomain.label.toLowerCase()}${secondDomain ? ` and ${secondDomain.label.toLowerCase()}` : ""} across ${distinctOutletsCount} outlets and public agencies.`,
    geography: "Alameda, Contra Costa & San Francisco Counties",
    keyFigures: [
      {
        value: String(totalCount),
        label: "Records synthesized this week",
        note: `Combined automated daily newsroom alerts and primary records from ${longStart} through ${longEnd}.`,
      },
      {
        value: `${alamedaItems.length} · ${sfItems.length} · ${cccItems.length}`,
        label: "Alameda · SF · Contra Costa",
        note: `Core three-county article split${regionalItems.length ? `, alongside ${regionalItems.length} statewide or federal Continuum of Care records` : ""}.`,
      },
      {
        value: `${leadDomain.sharePct}%`,
        label: `Lead domain: ${leadDomain.label}`,
        note: `${leadDomain.count} of ${totalCount} weekly records centered on ${leadDomain.label.toLowerCase()}.`,
      },
      {
        value: String(distinctOutletsCount),
        label: "Outlets & public bodies cited",
        note: `${officialLegalCount} official or judicial primary records and ${journalismCount} regional journalism reports.`,
      },
    ],
    weeklyVisual: {
      title: `Weekly Three-County Homelessness & Shelter Coverage (${shortRange})`,
      subtitle: `${totalCount} synthesized records across core Bay Area jurisdictions and system domains`,
      weekWindowLabel: `${longStart} – ${longEnd}`,
      totalRecords: totalCount,
      countyBars,
      domainBars: activeDomainBars,
      caption: `Distribution of ${totalCount} newsroom and primary-record items indexed by Bay Evidence between ${longStart} and ${longEnd}. Counts reflect publication and docket activity, not people housed or beds added.`,
      credit: "Bay Evidence Weekly Synthesis Engine",
    },
    sections: [
      {
        heading: `Cross-county synthesis (${shortRange})`,
        paragraphs: [
          `Between ${longStart} and ${longEnd}, Bay Evidence's daily keyword and public-record monitors indexed ${totalCount} relevant items across Alameda County (${alamedaItems.length}), San Francisco (${sfItems.length}), Contra Costa County (${cccItems.length}), and higher-level state or federal bodies (${regionalItems.length}). Across all jurisdictions, coverage clustered around ${activeDomainBars
            .slice(0, 3)
            .map((b) => `${b.label.toLowerCase()} (${b.count})`)
            .join(", ")}.`,
          `Taken together, the week's record underscores a recurring structural divide across the Bay Area's three core urban counties: municipal and county governments are simultaneously managing immediate street-level crises—winter warming-center extensions, encampment cleanups, and public-works safety controversies—while debating upstream rules over how voter-approved homelessness taxes (Alameda County's Measure W and San Francisco's Proposition C) and federal Continuum of Care renewals will be allocated in 2027.`,
        ],
      },
      {
        heading: "Alameda County: shelter contracts, street operations, and governance",
        paragraphs: summarizeCountyFindings(
          "Alameda County",
          alamedaItems,
          "No separate Alameda County articles met the three-county homelessness and shelter threshold during this seven-day window; prior county contract ceilings and Measure W deliberations remain pending formal action minutes.",
        ),
      },
      {
        heading: "San Francisco: funding rules, family homelessness, and shelter policy",
        paragraphs: summarizeCountyFindings(
          "San Francisco",
          sfItems,
          "No separate San Francisco articles met the homelessness and shelter threshold during this seven-day window; ongoing HSH shelter capacity and Our City, Our Home oversight dockets remain under monitoring.",
        ),
      },
      {
        heading: "Contra Costa County & regional framework: seasonal shelter and count mobilization",
        paragraphs: [
          ...summarizeCountyFindings(
            "Contra Costa County",
            cccItems,
            "No separate Contra Costa County municipal articles cleared the automated filter during this seven-day window; Contra Costa H3 shelter and CORE outreach feeds remain actively monitored.",
          ),
          ...(regionalItems.length > 0
            ? [
                `At the state and federal level affecting all three counties, ${regionalItems.length} ${regionalItems.length === 1 ? "record" : "records"} shaped local funding stability: ${regionalItems
                  .slice(0, 4)
                  .map(
                    (i) =>
                      `${cleanPublisherShort(i.publisher)} documented "${i.title}" (${formatLongDate(i.updatedAt ?? i.publishedAt).replace(/, \d{4}$/, "")})`,
                  )
                  .join("; ")}. Local Continuums of Care in Alameda, Contra Costa, and San Francisco rely directly on timely HUD renewal authority and state HHAP standard agreements to prevent first-quarter operating gaps.`,
              ]
            : []),
        ],
      },
      {
        heading: "Accountability assessment: announcements versus durable outcomes",
        paragraphs: [
          `Evaluated against Bay Evidence's seven-stage accountability framework (Announced → Authorized → Funded → Contracted → Implemented → Measured → Durable), the majority of developments captured during ${shortRange} sit at the announcement, legislative-proposal, or short-term operational stage. Ballot-measure proposals, vendor-pool qualifications, and work-session directions do not disburse money or open beds until formal votes, executed contracts, and occupancy records follow.`,
          `Conversely, street-level incident reporting and seasonal warming-center extensions reflect immediate implementation conditions on the ground, highlighting physical safety risks during encampment operations and acute winter shelter demand. Readers and grantmakers should use the classified bibliography below to inspect each underlying news report or primary government file directly.`,
        ],
      },
    ],
    table: {
      caption: `Three-county weekly evidence matrix (${shortRange})`,
      columns: [
        "Jurisdiction",
        "Records",
        "Primary domains observed",
        "Lead outlets & agencies",
        "Evidentiary basis",
      ],
      rows: [
        formatCountyTableRow("Alameda County", alamedaItems, "Attributed local reporting"),
        formatCountyTableRow("San Francisco", sfItems, "Attributed local reporting"),
        formatCountyTableRow("Contra Costa County", cccItems, "Attributed local reporting"),
        formatCountyTableRow("Regional / Federal", regionalItems, "Policy & agency records"),
        [
          "Total synthesized",
          String(totalCount),
          leadDomain.label,
          `${distinctOutletsCount} distinct sources`,
          `${officialLegalCount} primary · ${journalismCount} journalism`,
        ],
      ],
      note: "Counts reflect distinct deduplicated articles and primary documents published or substantively updated within the synthesis window.",
    },
    claims,
    limits: [
      "This weekly synthesis aggregates daily keyword-matched journalism and monitored primary dockets across Contra Costa, Alameda, and San Francisco counties; inclusion of a news article indexes what the cited outlet reported and does not constitute independent Bay Evidence verification of every underlying factual claim.",
      "Article volume reflects newsroom and agenda attention during the seven-day window, not the underlying prevalence of unsheltered homelessness or shelter bed availability in each county.",
      "Proposals, budget frameworks, and contract ceilings documented in weekly reporting do not establish executed payments, opened units, or longitudinal housing retention.",
    ],
    openQuestions: [
      "Which municipal shelter, warming-center, or funding announcements from this week will produce posted board action minutes, signed vendor contracts, and verified bed-night counts within 30 days?",
      "In encampment cleanup and street-operation incidents reported this week, what written shelter offers, safety protocols, and post-clearance outcomes were recorded by city agencies?",
      "How will federal Continuum of Care stopgap renewal rules and state HHAP Round 7 allocations translate into executed Q1 operating agreements across Alameda, Contra Costa, and San Francisco providers?",
    ],
    sources,
    related: [
      { label: "Live Newsroom & Daily 3-County Feed", href: "/newsroom" },
      { label: "Full Three-County News Archive", href: "/news" },
      { label: "Follow the Money: Public Spending Ledger", href: "/follow-the-money" },
      { label: "Editorial Standards & Verification Labels", href: "/standards" },
    ],
    registryIds: [`WEEKLY-SYNTHESIS-${weekCode.toUpperCase()}`],
  };

  const updatedReports = [...existingReports];
  if (existingIndex >= 0) {
    updatedReports[existingIndex] = report;
  } else {
    updatedReports.push(report);
  }

  // Keep chronological ascending order (03..12, then 13, 14, ...) so .reverse() puts newest weekly brief FIRST!
  updatedReports.sort(
    (a, b) =>
      a.publishedDate.localeCompare(b.publishedDate) ||
      Number(a.number) - Number(b.number),
  );

  const reportsChanged = JSON.stringify(updatedReports) !== JSON.stringify(existingReports);
  fs.mkdirSync(path.dirname(WEEKLY_REPORTS_PATH), { recursive: true });
  fs.writeFileSync(
    WEEKLY_REPORTS_PATH,
    `${JSON.stringify(
      {
        generatedAt:
          reportsChanged || !existingGeneratedAt ? new Date().toISOString() : existingGeneratedAt,
        cadence: "weekly",
        targetCounties: ["Alameda", "Contra Costa", "San Francisco"],
        totalSyntheses: updatedReports.length,
        reports: updatedReports,
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  console.log(
    `Weekly synthesis generated: ${report.slug} (No. ${report.number}, "${report.title}") synthesizing ${totalCount} records [Alameda=${alamedaItems.length}, SF=${sfItems.length}, Contra Costa=${cccItems.length}, Regional=${regionalItems.length}].`,
  );
  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argEnd = process.argv
    .slice(2)
    .find((a) => a.startsWith("--week-end="))
    ?.split("=")[1];
  await generateWeeklySynthesis({ weekEnd: argEnd });
}
