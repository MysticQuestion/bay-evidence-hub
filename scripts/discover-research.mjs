import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const config = JSON.parse(await readFile("data/discovery-config.json", "utf8"));
const queuePath = "data/candidates/review-queue.json";
const lookbackDays = Number(process.env.DISCOVERY_LOOKBACK_DAYS || 3);
const retrievedAt = new Date().toISOString();
const fromDate = new Date(Date.now() - lookbackDays * 86400000)
  .toISOString()
  .slice(0, 10);

let queue = { schemaVersion: "1.0.0", updatedAt: null, candidates: [] };
try {
  queue = JSON.parse(await readFile(queuePath, "utf8"));
} catch {
  // First discovery run creates the queue.
}

const existingKeys = new Set(
  queue.candidates.map((item) => item.dedupeKey).filter(Boolean),
);
const discovered = [];
const rejected = { irrelevant: 0, excludedType: 0, futureDated: 0 };

function hash(value) {
  return createHash("sha256").update(value).digest("hex").slice(0, 16);
}

function decodeXml(value = "") {
  return value
    .replaceAll("<![CDATA[", "")
    .replaceAll("]]>", "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function xmlValue(block, tag) {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return decodeXml(match?.[1] || "");
}

function normalize(value = "") {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function includesPhrase(text, phrase) {
  return normalize(text).includes(normalize(phrase));
}

function isLikelyRelevant(text) {
  const excluded = (config.titleExclusions || []).some((phrase) =>
    includesPhrase(text, phrase),
  );
  if (excluded) return false;

  const geographyCollision = (config.geographyExclusions || []).some((place) =>
    includesPhrase(text, place),
  );
  const foreignGreaterBayCollision = /guangdong|hong kong|macao|shenzhen|china/i.test(text);
  if (foreignGreaterBayCollision) return false;

  const localJurisdictionSignal = /san francisco|alameda|contra costa|marin|napa|san mateo|santa clara|solano|sonoma|oakland|berkeley/i.test(text);
  if (geographyCollision && !localJurisdictionSignal) return false;

  return (config.relevanceTerms || []).some((term) =>
    includesPhrase(text, term),
  );
}

function isFutureDate(dateParts = []) {
  if (!dateParts.length) return false;
  const [year, month = 1, day = 1] = dateParts;
  const candidate = new Date(Date.UTC(year, month - 1, day));
  const retrievalDayEnd = new Date(`${retrievedAt.slice(0, 10)}T23:59:59Z`);
  return candidate > retrievalDayEnd;
}

function inferTags(text) {
  const haystack = normalize(text);
  const geographies = config.geographies.filter((item) =>
    haystack.includes(normalize(item)),
  );
  const topics = config.topics.filter((item) =>
    normalize(item)
      .split(/\s+/)
      .some((term) => term.length > 5 && haystack.includes(term)),
  );
  return { geographies, topics };
}

function addCandidate(candidate) {
  if (!candidate.dedupeKey || existingKeys.has(candidate.dedupeKey)) return false;
  existingKeys.add(candidate.dedupeKey);
  discovered.push(candidate);
  return true;
}

async function discoverCrossref() {
  for (const query of config.scholarlyQueries) {
    const params = new URLSearchParams({
      "query.bibliographic": query,
      filter: `from-pub-date:${fromDate}`,
      rows: "50",
      select: "DOI,title,author,published,published-online,published-print,publisher,URL,type,subject,created,indexed",
    });

    const response = await fetch(`https://api.crossref.org/works?${params}`, {
      headers: {
        "user-agent": "BayEvidenceDiscovery/1.0 (https://github.com/MysticQuestion/bay-evidence-hub)",
        accept: "application/json",
      },
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      console.warn(`Crossref query failed (${response.status}): ${query}`);
      continue;
    }

    const payload = await response.json();
    for (const work of payload.message?.items || []) {
      const doi = work.DOI?.toLowerCase() || null;
      const url = work.URL || (doi ? `https://doi.org/${doi}` : null);
      const title = work.title?.[0]?.trim();
      if (!title || !url) continue;

      const tagText = `${title} ${(work.subject || []).join(" ")}`;
      if ((config.excludedCrossrefTypes || []).includes(work.type)) {
        rejected.excludedType += 1;
        continue;
      }
      if (!isLikelyRelevant(tagText)) {
        rejected.irrelevant += 1;
        continue;
      }
      const { geographies, topics } = inferTags(tagText);
      const dateParts =
        work["published-online"]?.["date-parts"]?.[0] ||
        work["published-print"]?.["date-parts"]?.[0] ||
        work.published?.["date-parts"]?.[0] ||
        [];
      if (isFutureDate(dateParts)) {
        rejected.futureDated += 1;
        continue;
      }
      const publicationDate = dateParts.length
        ? dateParts.map((value) => String(value).padStart(2, "0")).join("-")
        : null;
      const authors = (work.author || [])
        .map((author) => [author.given, author.family].filter(Boolean).join(" "))
        .filter(Boolean);
      const dedupeKey = doi ? `doi:${doi}` : `url:${url}`;

      addCandidate({
        provisionalId: `BE-CAND-${hash(dedupeKey)}`,
        dedupeKey,
        sourceClass: "SCHOLARLY_RESEARCH",
        evidenceTier: "B",
        editorialState: "PENDING_REVIEW",
        evidenceQualityState: "PENDING_REVIEW",
        freshnessState: "CURRENT",
        discoveryMethod: "CROSSREF_API",
        discoveryQuery: query,
        title,
        authors,
        publisher: work.publisher || null,
        doi,
        canonicalUrl: url,
        publicationDate,
        retrievalDate: retrievedAt,
        referencePeriod: null,
        geographies,
        topics,
        summary: null,
        methodologyNotes: null,
        limitations: [
          "Bibliographic metadata discovery only; full study must be read before claims are synthesized.",
        ],
        corroborationRequirements: [
          "Review methods, sample, geography, outcome definitions, and limitations before publication.",
        ],
        relatedRecordIds: [],
      });
    }
  }
}

async function discoverNewsLeads() {
  for (const query of config.newsLeadQueries) {
    const feedUrl = new URL("https://news.google.com/rss/search");
    feedUrl.searchParams.set("q", `${query} when:${lookbackDays}d`);
    feedUrl.searchParams.set("hl", "en-US");
    feedUrl.searchParams.set("gl", "US");
    feedUrl.searchParams.set("ceid", "US:en");

    const response = await fetch(feedUrl, {
      headers: {
        "user-agent": "BayEvidenceDiscovery/1.0 (https://github.com/MysticQuestion/bay-evidence-hub)",
        accept: "application/rss+xml,application/xml,text/xml",
      },
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      console.warn(`News discovery feed failed (${response.status}): ${query}`);
      continue;
    }

    const xml = await response.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((match) => match[1]);

    for (const item of items.slice(0, 30)) {
      const title = xmlValue(item, "title");
      const discoveryUrl = xmlValue(item, "link");
      const publicationDateRaw = xmlValue(item, "pubDate");
      const sourceMatch = item.match(/<source(?:\s+url="([^"]+)")?>([\s\S]*?)<\/source>/i);
      const publisher = decodeXml(sourceMatch?.[2] || "") || null;
      const publisherUrl = sourceMatch?.[1] || null;
      if (!title || !discoveryUrl) continue;

      const leadText = `${title} ${publisher || ""}`;
      if (!isLikelyRelevant(leadText)) {
        rejected.irrelevant += 1;
        continue;
      }
      const dedupeKey = `url:${discoveryUrl}`;
      const { geographies, topics } = inferTags(leadText);

      addCandidate({
        provisionalId: `BE-CAND-${hash(dedupeKey)}`,
        dedupeKey,
        sourceClass: "JOURNALISM_DISCOVERY",
        evidenceTier: "C",
        editorialState: "PENDING_REVIEW",
        evidenceQualityState: "PENDING_REVIEW",
        freshnessState: "CURRENT",
        discoveryMethod: "NEWS_SEARCH_FEED",
        discoveryQuery: query,
        title,
        authors: [],
        publisher,
        publisherUrl,
        canonicalUrl: null,
        discoveryUrl,
        publicationDate: publicationDateRaw
          ? new Date(publicationDateRaw).toISOString()
          : null,
        retrievalDate: retrievedAt,
        referencePeriod: null,
        geographies,
        topics,
        summary: null,
        methodologyNotes: null,
        limitations: [
          "Search-feed discovery record. Resolve the publisher canonical URL and review the original article before publication.",
          "Journalism may establish facts through reporting but should be distinguished from administrative datasets and scholarly evaluation.",
        ],
        corroborationRequirements: [
          "Read original publisher page.",
          "Identify primary documents or data cited by the reporting when available.",
        ],
        relatedRecordIds: [],
      });
    }
  }
}

await Promise.allSettled([discoverCrossref(), discoverNewsLeads()]);

queue = {
  schemaVersion: "1.0.0",
  updatedAt: retrievedAt,
  candidates: [...discovered, ...queue.candidates].slice(0, 2000),
};

await mkdir("data/candidates", { recursive: true });
await writeFile(queuePath, `${JSON.stringify(queue, null, 2)}\n`);

console.log(`Discovery completed at ${retrievedAt}.`);
console.log(`New candidates: ${discovered.length}. Queue size: ${queue.candidates.length}.`);
console.log(
  `Rejected before queue: ${rejected.irrelevant} irrelevant or collision, ${rejected.excludedType} excluded publication type, ${rejected.futureDated} future-dated.`,
);
