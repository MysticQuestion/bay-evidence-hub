#!/usr/bin/env node
/**
 * Bay Evidence — Automated Daily Newsroom Intake & Keyword Alert Engine
 *
 * Monitors Bay Area homelessness, houselessness, shelter, interim/supportive housing,
 * encampment, and public-spending developments across Contra Costa, Alameda, and
 * San Francisco counties (plus material Bay Area regional reporting).
 *
 * Publishes verified-relevance items directly to data/newsroom/automated-news.json
 * (merged into NEWS_ARCHIVE / NEWS_ARCHIVE_LISTED on /news, /newsroom, /, and /news.xml)
 * and updates data/candidates/review-queue.json.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONFIG_PATH = path.join(ROOT, "data", "discovery-config.json");
const NEWS_ARCHIVE_TS_PATH = path.join(ROOT, "src", "lib", "news-archive.ts");
const AUTOMATED_NEWS_PATH = path.join(ROOT, "data", "newsroom", "automated-news.json");
const QUEUE_PATH = path.join(ROOT, "data", "candidates", "review-queue.json");

const USER_AGENT =
  "Mozilla/5.0 (compatible; BayEvidenceNewsroomBot/2.0; +https://bayevidence.com/standards)";

const LOW_SIGNAL_PUBLISHERS = new Set([
  "msn",
  "aol.com",
  "yahoo",
  "yahoo news",
  "newsbreak",
  "newsbreak: local news & alerts",
  "wplg local 10",
  "live 5 news",
  "pr newswire",
  "business wire",
  "globenewswire",
  "accesswire",
  "ein news",
]);

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function decodeHtmlEntities(input = "") {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#([0-9]+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&nbsp;/gi, " ")
    .replace(/&apos;/gi, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&ndash;/gi, "–")
    .replace(/&mdash;/gi, "—")
    .replace(/&lsquo;|&rsquo;/gi, "'")
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&hellip;/gi, "...")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function stripHtml(input = "") {
  // Decode once first so double-encoded XML entities (&amp;#8217; or &lt;img ...&gt;) become clean tags/entities
  const once = decodeHtmlEntities(input)
    .replace(/<figure[\s\S]*?<\/figure>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<img\b[\s\S]*?\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/"\s*data-[a-z0-9-]+="[^"]*"\s*\/?>/gi, " ");
  return decodeHtmlEntities(once).replace(/\s+/g, " ").trim();
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsTerm(haystackLower, termLower) {
  const escaped = escapeRegex(termLower.trim());
  const pattern = new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, "i");
  return pattern.test(haystackLower);
}

function toPacificIsoDate(dateInput) {
  const parsed = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(parsed.getTime())) return null;
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(parsed);
  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;
  return year && month && day ? `${year}-${month}-${day}` : null;
}

function normalizeTitleFingerprint(title) {
  return title
    .toLowerCase()
    .replace(/['’"“”]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token))
    .join(" ");
}

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "that",
  "this",
  "into",
  "over",
  "after",
  "before",
  "under",
  "about",
  "more",
  "than",
  "new",
  "how",
  "why",
  "what",
  "when",
  "where",
  "who",
  "will",
  "could",
  "would",
  "says",
  "say",
  "amid",
  "are",
  "was",
  "were",
  "has",
  "have",
]);

function titleSimilarity(a, b) {
  const tokensA = new Set(normalizeTitleFingerprint(a).split(" ").filter(Boolean));
  const tokensB = new Set(normalizeTitleFingerprint(b).split(" ").filter(Boolean));
  if (tokensA.size === 0 || tokensB.size === 0) return 0;
  let intersection = 0;
  for (const t of tokensA) {
    if (tokensB.has(t)) intersection += 1;
  }
  const union = new Set([...tokensA, ...tokensB]).size;
  return union === 0 ? 0 : intersection / union;
}

function slugifyForId(value) {
  return value
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 36);
}

async function fetchText(url, accept = "application/rss+xml, application/xml, text/xml, */*") {
  const response = await fetch(url, {
    redirect: "follow",
    headers: {
      "user-agent": USER_AGENT,
      accept,
    },
    signal: AbortSignal.timeout(12_000),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return await response.text();
}

function extractXmlTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const match = block.match(re);
  return match ? match[1].trim() : "";
}

function parseRssItems(xml, options = {}) {
  const items = [];
  const itemBlocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];

  for (const block of itemBlocks) {
    const rawTitle = stripHtml(extractXmlTag(block, "title"));
    const rawLink =
      stripHtml(extractXmlTag(block, "link")) || stripHtml(extractXmlTag(block, "guid"));
    const pubDateRaw =
      stripHtml(extractXmlTag(block, "pubDate")) || stripHtml(extractXmlTag(block, "dc:date"));
    const rawDescription = extractXmlTag(block, "description");
    const contentEncoded = extractXmlTag(block, "content:encoded");

    const sourceTagMatch = block.match(
      /<source(?:\s+url=["']([^"']+)["'])?[^>]*>([\s\S]*?)<\/source>/i,
    );
    const sourcePublisher = sourceTagMatch ? stripHtml(sourceTagMatch[2]) : "";
    const sourceDomainUrl = sourceTagMatch?.[1] ? stripHtml(sourceTagMatch[1]) : "";

    const categories = [...block.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/gi)]
      .map((m) => stripHtml(m[1]))
      .filter(Boolean);

    let title = rawTitle;
    let publisher = options.defaultPublisher || sourcePublisher || "";

    if (options.isGoogleNews) {
      if (sourcePublisher && title.endsWith(` - ${sourcePublisher}`)) {
        title = title.slice(0, -` - ${sourcePublisher}`.length).trim();
      } else if (!publisher && title.includes(" - ")) {
        const lastDash = title.lastIndexOf(" - ");
        if (lastDash > 20) {
          publisher = title.slice(lastDash + 3).trim();
          title = title.slice(0, lastDash).trim();
        }
      }
    }

    const descriptionText = stripHtml(rawDescription || contentEncoded);
    // Google News descriptions often just repeat the headline + publisher; clean that out.
    let cleanSnippet = descriptionText;
    if (options.isGoogleNews) {
      if (
        cleanSnippet.toLowerCase().startsWith(title.toLowerCase().slice(0, 35)) &&
        cleanSnippet.length <= title.length + publisher.length + 25
      ) {
        cleanSnippet = "";
      }
    }
    if (cleanSnippet.length > 360) {
      cleanSnippet = `${cleanSnippet.slice(0, 357).replace(/\s+\S*$/, "")}...`;
    }

    if (!title || !rawLink || !/^https?:\/\//i.test(rawLink)) continue;

    items.push({
      title,
      link: rawLink,
      publisher: publisher || "Public reporting",
      publisherOrigin: sourceDomainUrl || null,
      pubDateRaw,
      publishedAt: toPacificIsoDate(pubDateRaw),
      snippet: cleanSnippet,
      categories,
      feedName: options.feedName || "RSS Feed",
      defaultCounty: options.defaultCounty || null,
      defaultGeography: options.defaultGeography || null,
      hintCounty: options.hintCounty || null,
      isGoogleNews: Boolean(options.isGoogleNews),
    });
  }

  return items;
}

function loadExistingStaticArchive() {
  const source = fs.readFileSync(NEWS_ARCHIVE_TS_PATH, "utf8");
  const existingIds = new Set([...source.matchAll(/\bid:\s*["']([^"']+)["']/g)].map((m) => m[1]));
  const existingUrlList = [...source.matchAll(/\bsourceUrl:\s*["']([^"']+)["']/g)].map((m) =>
    m[1].trim().replace(/\/+$/, ""),
  );
  const existingUrls = new Set(existingUrlList);
  const existingUrlSlugTitles = existingUrlList
    .map((u) => {
      try {
        const seg = new URL(u).pathname.split("/").filter(Boolean).pop() || "";
        return seg.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ");
      } catch {
        return "";
      }
    })
    .filter((s) => s.split(" ").length >= 5);
  const existingTitles = [
    ...[...source.matchAll(/\btitle:\s*["']([^"']+)["']/g)].map((m) => m[1]),
    ...existingUrlSlugTitles,
  ];
  return { existingIds, existingUrls, existingTitles };
}

function loadExistingAutomatedPayload() {
  if (!fs.existsSync(AUTOMATED_NEWS_PATH)) {
    return { generatedAt: null, generatedDatePacific: null, feedDiagnostics: [], items: [] };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(AUTOMATED_NEWS_PATH, "utf8"));
    return {
      generatedAt: parsed.generatedAt ?? null,
      generatedDatePacific: parsed.generatedDatePacific ?? null,
      feedDiagnostics: Array.isArray(parsed.feedDiagnostics) ? parsed.feedDiagnostics : [],
      items: Array.isArray(parsed.items) ? parsed.items : [],
    };
  } catch {
    return { generatedAt: null, generatedDatePacific: null, feedDiagnostics: [], items: [] };
  }
}

function classifyGeography(candidate, config) {
  const titleAndSnippet =
    `${candidate.title} ${candidate.snippet} ${candidate.categories.join(" ")}`.toLowerCase();
  const titleOnly = candidate.title.toLowerCase();

  // Priority order: explicit place match in title first, then in full text, across the 3 core counties then Regional
  const countyOrder = ["Contra Costa", "Alameda", "San Francisco", "Regional"];

  for (const pass of ["title", "full"]) {
    const text = pass === "title" ? titleOnly : titleAndSnippet;
    const matchedCounties = [];

    for (const countyKey of countyOrder) {
      const matcher = config.countyMatchers[countyKey];
      if (!matcher) continue;
      for (const place of matcher.places) {
        if (containsTerm(text, place.term)) {
          matchedCounties.push({
            county: countyKey,
            geography: place.label,
            matchedPlace: place.term,
          });
          break;
        }
      }
    }

    const specificCounties = matchedCounties.filter((m) => m.county !== "Regional");
    if (specificCounties.length === 1) {
      return specificCounties[0];
    }
    if (specificCounties.length > 1) {
      // Multi-county Bay Area story: if hintCounty matches one of them, or label Regional with county detail
      const joinedLabels = specificCounties.map((m) => m.county).join(" · ");
      return {
        county: specificCounties[0].county,
        geography: `Bay Area (${joinedLabels})`,
        matchedPlace: specificCounties.map((m) => m.matchedPlace).join(", "),
      };
    }
    if (matchedCounties.length > 0) {
      return matchedCounties[0];
    }
  }

  // Direct local newsrooms dedicated to a single Bay Area city/county
  if (candidate.defaultCounty && candidate.defaultGeography) {
    return {
      county: candidate.defaultCounty,
      geography: candidate.defaultGeography,
      matchedPlace: candidate.defaultGeography.toLowerCase(),
    };
  }

  return null;
}

function classifyTopicAndType(candidate, matchedKeywords) {
  const text =
    `${candidate.title} ${candidate.snippet} ${candidate.categories.join(" ")}`.toLowerCase();
  const topics = [];

  if (
    /\b(shelter|shelters|navigation center|warming center|winter shelter|cabin|tiny home|tuff shed|interim housing|safe parking)\b/i.test(
      text,
    )
  ) {
    topics.push("Shelters & interim housing");
  }
  if (/\b(encampment|encampments|sweep|sweeps|abatement|tent|clearance|rv|vehicle)\b/i.test(text)) {
    topics.push("Encampments & street policy");
  }
  if (
    /\b(supportive housing|homekey|affordable housing|transitional housing|rapid rehousing|voucher|section 8)\b/i.test(
      text,
    )
  ) {
    topics.push("Supportive housing & placements");
  }
  if (
    /\b(budget|funding|grant|contract|audit|million|billion|measure w|prop c|our city our home|hhap|spending|tax)\b/i.test(
      text,
    )
  ) {
    topics.push("Public spending & funding");
  }
  if (/\b(point-in-time|pit count|count|survey|data|report|study|audit)\b/i.test(text)) {
    topics.push("Counts & research");
  }
  if (/\b(eviction|evictions|rent|tenant|prevention|displacement)\b/i.test(text)) {
    topics.push("Eviction & homelessness prevention");
  }
  if (/\b(court|lawsuit|judge|ruling|ordinance|ban|arrest|citation)\b/i.test(text)) {
    topics.push("Law & municipal enforcement");
  }

  if (topics.length === 0) {
    topics.push("Homelessness & housing systems");
  }

  let articleType = "reporting";
  if (
    /\b(opinion|editorial|op-ed|commentary|column|letter to the editor|guestamas|perspective)\b/i.test(
      candidate.title,
    )
  ) {
    articleType = "commentary";
  } else if (
    /\b(audit|study|report finds|analysis|point-in-time|dataset)\b/i.test(candidate.title)
  ) {
    articleType = "analysis";
  }

  return {
    topic: topics.slice(0, 3).join(" · "),
    articleType,
    primaryDomain: topics[0],
    keywordSummary: matchedKeywords.slice(0, 4).join(", "),
  };
}

function evaluateCandidate(candidate, config, cutoffIsoDate) {
  if (!candidate.publishedAt || candidate.publishedAt < cutoffIsoDate) {
    return { accepted: false, reason: "outside_date_window" };
  }

  const publisherLower = (candidate.publisher || "").toLowerCase().trim();
  if (LOW_SIGNAL_PUBLISHERS.has(publisherLower)) {
    return { accepted: false, reason: "low_signal_aggregator" };
  }

  const combinedText =
    `${candidate.title} ${candidate.snippet} ${candidate.publisher}`.toLowerCase();

  if (/made\s+with\s+lovable|lovable\.(?:app|dev)/i.test(combinedText)) {
    return { accepted: false, reason: "forbidden_vendor_token" };
  }

  for (const excluded of config.excludeTerms) {
    if (containsTerm(combinedText, excluded)) {
      return { accepted: false, reason: `excluded_term:${excluded}` };
    }
  }

  const matchedCore = config.coreHomelessnessTerms.filter((term) =>
    containsTerm(combinedText, term),
  );
  const matchedSecondary = config.secondaryHousingContextTerms.filter((term) =>
    containsTerm(combinedText, term),
  );

  // Require at least 1 core homelessness/houselessness/shelter term in title or snippet,
  // OR at least 2 secondary housing-insecurity terms with 1 in the title.
  const titleLower = candidate.title.toLowerCase();
  const titleHasCore = config.coreHomelessnessTerms.some((term) => containsTerm(titleLower, term));
  const titleHasSecondary = config.secondaryHousingContextTerms.some((term) =>
    containsTerm(titleLower, term),
  );

  const subjectRelevant =
    titleHasCore ||
    (matchedCore.length >= 1 && (titleHasSecondary || !candidate.isGoogleNews)) ||
    matchedCore.length >= 2 ||
    (titleHasSecondary && matchedSecondary.length >= 2);

  if (!subjectRelevant) {
    return { accepted: false, reason: "insufficient_homelessness_nexus" };
  }

  const geo = classifyGeography(candidate, config);
  if (!geo) {
    return { accepted: false, reason: "no_bay_area_county_match" };
  }

  const allMatchedKeywords = [...new Set([...matchedCore, ...matchedSecondary])];
  const classification = classifyTopicAndType(candidate, allMatchedKeywords);

  // Score relevance so highest-signal 3-county stories rank first
  let score = matchedCore.length * 3 + matchedSecondary.length;
  if (titleHasCore) score += 5;
  if (["Contra Costa", "Alameda", "San Francisco"].includes(geo.county)) score += 4;
  if (!candidate.isGoogleNews) score += 3; // Direct local newsroom URL bonus

  return {
    accepted: true,
    score,
    geo,
    matchedKeywords: allMatchedKeywords,
    classification,
  };
}

export async function runDailyNewsroomUpdate() {
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
  const now = new Date();
  const todayIso = toPacificIsoDate(now);
  const cutoffDate = new Date(now.getTime() - (config.rollingWindowDays ?? 30) * 86_400_000);
  const cutoffIsoDate = toPacificIsoDate(cutoffDate);

  const { existingIds, existingUrls, existingTitles } = loadExistingStaticArchive();
  const existingAutomatedPayload = loadExistingAutomatedPayload();
  const existingAutomatedRaw = existingAutomatedPayload.items;
  const existingAutomated = existingAutomatedRaw.filter((item) => {
    const pubLower = (item.publisher || "").toLowerCase().trim();
    if (LOW_SIGNAL_PUBLISHERS.has(pubLower)) return false;
    const combined =
      `${item.title || ""} ${item.editorNote || ""} ${item.publisher || ""}`.toLowerCase();
    for (const excluded of config.excludeTerms ?? []) {
      if (containsTerm(combined, excluded)) return false;
    }
    return true;
  });
  const prunedExistingCount = existingAutomatedRaw.length - existingAutomated.length;

  const knownIds = new Set([...existingIds, ...existingAutomated.map((i) => i.id)]);
  const knownUrls = new Set([
    ...existingUrls,
    ...existingAutomated.map((i) => i.sourceUrl.trim().replace(/\/+$/, "")),
  ]);
  const knownTitles = [...existingTitles, ...existingAutomated.map((i) => i.title)];

  const rawFetched = [];
  const feedDiagnostics = [];

  // 1. Fetch direct local Bay Area journalism RSS feeds
  for (const feed of config.directLocalRssFeeds ?? []) {
    try {
      const xml = await fetchText(feed.url);
      const parsed = parseRssItems(xml, {
        feedName: feed.name,
        defaultPublisher: feed.publisher,
        defaultCounty: feed.defaultCounty,
        defaultGeography: feed.defaultGeography,
        isGoogleNews: false,
      });
      rawFetched.push(...parsed);
      feedDiagnostics.push({ source: feed.name, status: "ok", items: parsed.length });
    } catch (error) {
      feedDiagnostics.push({
        source: feed.name,
        status: "error",
        error: String(error.message ?? error),
      });
    }
  }

  // 2. Fetch targeted 3-county Google News RSS keyword alert feeds
  for (const alertFeed of config.googleNewsAlertFeeds ?? []) {
    try {
      const xml = await fetchText(alertFeed.url);
      const parsed = parseRssItems(xml, {
        feedName: alertFeed.name,
        hintCounty: alertFeed.hintCounty,
        isGoogleNews: true,
      });
      rawFetched.push(...parsed);
      feedDiagnostics.push({ source: alertFeed.name, status: "ok", items: parsed.length });
    } catch (error) {
      feedDiagnostics.push({
        source: alertFeed.name,
        status: "error",
        error: String(error.message ?? error),
      });
    }
  }

  // 3. Evaluate, score, and deduplicate candidates
  const evaluated = [];
  for (const candidate of rawFetched) {
    const result = evaluateCandidate(candidate, config, cutoffIsoDate);
    if (!result.accepted) continue;
    evaluated.push({ candidate, ...result });
  }

  // Sort by direct URL preference, relevance score descending, then date descending
  evaluated.sort((a, b) => {
    if (a.candidate.isGoogleNews !== b.candidate.isGoogleNews) {
      return a.candidate.isGoogleNews ? 1 : -1;
    }
    if (b.score !== a.score) return b.score - a.score;
    return b.candidate.publishedAt.localeCompare(a.candidate.publishedAt);
  });

  const acceptedNewItems = [];
  for (const entry of evaluated) {
    if (acceptedNewItems.length >= (config.maxDailyAdditions ?? 25)) break;

    const normalizedUrl = entry.candidate.link.trim().replace(/\/+$/, "");
    if (knownUrls.has(normalizedUrl)) continue;

    // Check near-duplicate title against static archive, existing automated archive, and newly accepted items
    const isDuplicateTitle = knownTitles.some(
      (existingTitle) => titleSimilarity(existingTitle, entry.candidate.title) >= 0.68,
    );
    if (isDuplicateTitle) continue;

    const countyCode =
      entry.geo.county === "Contra Costa"
        ? "CCC"
        : entry.geo.county === "Alameda"
          ? "ALA"
          : entry.geo.county === "San Francisco"
            ? "SF"
            : "BAY";

    const slugPart = slugifyForId(entry.candidate.title);
    const shortHash = sha256(`${normalizedUrl}|${entry.candidate.title}`).slice(0, 6).toUpperCase();
    const id = `NA-AUTO-${entry.candidate.publishedAt}-${countyCode}-${slugPart}-${shortHash}`;
    if (knownIds.has(id)) continue;

    const snippetSentence =
      entry.candidate.snippet &&
      titleSimilarity(entry.candidate.snippet, entry.candidate.title) < 0.75
        ? ` Summary excerpt: ${entry.candidate.snippet}`
        : "";

    const editorNote =
      `Automated daily newsroom alert (${entry.geo.geography}; matched keywords: ${entry.classification.keywordSummary}). ` +
      `Attributed reporting from ${entry.candidate.publisher}; inclusion indexes the public report for the Bay Evidence newsroom and Weekly Evidence Synthesis without independently verifying underlying agency or causal claims.${snippetSentence}`;

    const newsItem = {
      id,
      publishedAt: entry.candidate.publishedAt,
      title: entry.candidate.title,
      publisher: entry.candidate.publisher,
      geography: entry.geo.geography,
      county: entry.geo.county,
      topic: entry.classification.topic,
      articleType: entry.classification.articleType,
      sourceUrl: entry.candidate.link,
      intakeSource: "Automated Daily Newsroom Alert",
      editorNote,
      matchedKeywords: entry.matchedKeywords,
      primaryDomain: entry.classification.primaryDomain,
      discoveredAt: todayIso,
    };

    knownIds.add(id);
    knownUrls.add(normalizedUrl);
    knownTitles.push(newsItem.title);
    acceptedNewItems.push(newsItem);
  }

  // Merge new items with existing automated archive, sorted newest first
  const mergedAutomated = [...acceptedNewItems, ...existingAutomated]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id))
    .slice(0, config.maxAutomatedArchiveItems ?? 250);

  fs.mkdirSync(path.dirname(AUTOMATED_NEWS_PATH), { recursive: true });
  const hasNewNewsroomItems =
    acceptedNewItems.length > 0 || prunedExistingCount > 0 || !existingAutomatedPayload.generatedAt;
  const automatedPayload = {
    generatedAt: hasNewNewsroomItems ? now.toISOString() : existingAutomatedPayload.generatedAt,
    generatedDatePacific: hasNewNewsroomItems
      ? todayIso
      : existingAutomatedPayload.generatedDatePacific || todayIso,
    targetCounties: config.targetCounties,
    totalItems: mergedAutomated.length,
    addedLastRun: acceptedNewItems.length,
    feedDiagnostics: hasNewNewsroomItems
      ? feedDiagnostics
      : existingAutomatedPayload.feedDiagnostics,
    items: mergedAutomated,
  };
  fs.writeFileSync(AUTOMATED_NEWS_PATH, `${JSON.stringify(automatedPayload, null, 2)}\n`, "utf8");

  // Also refresh Crossref + watched official pages into data/candidates/review-queue.json
  const scholarlyAndWatchCandidates = [];
  for (const query of config.crossrefQueries ?? []) {
    try {
      const url = `https://api.crossref.org/works?query=${encodeURIComponent(query)}&rows=5&sort=published&order=desc`;
      const raw = await fetchText(url, "application/json");
      const data = JSON.parse(raw);
      for (const work of data?.message?.items ?? []) {
        const title = work.title?.[0];
        const link = work.URL || (work.DOI ? `https://doi.org/${work.DOI}` : "");
        if (!title || !link) continue;
        scholarlyAndWatchCandidates.push({
          id: `cand-crossref-${sha256(link).slice(0, 12)}`,
          channel: "crossref",
          sourceName: query,
          title: stripHtml(title),
          url: link,
          publishedRaw: work.created?.["date-time"] || null,
          summary: stripHtml(work["container-title"]?.[0] || work.publisher || ""),
          discoveredAt: now.toISOString(),
          status: "pending_editorial_review",
        });
      }
    } catch {
      // Non-fatal scholarly check
    }
  }

  for (const watch of config.sourceWatchUrls ?? []) {
    try {
      const html = await fetchText(watch.url, "text/html,*/*");
      const pageTitle = stripHtml(
        html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || watch.name,
      );
      scholarlyAndWatchCandidates.push({
        id: `watch-${watch.id}-${sha256(html).slice(0, 12)}`,
        channel: "official-page-watch",
        sourceName: watch.name,
        county: watch.county,
        title: `${watch.name} — ${pageTitle}`,
        url: watch.url,
        contentFingerprint: sha256(html),
        discoveredAt: now.toISOString(),
        status: "monitored",
      });
    } catch {
      // Non-fatal watch check
    }
  }

  fs.mkdirSync(path.dirname(QUEUE_PATH), { recursive: true });
  fs.writeFileSync(
    QUEUE_PATH,
    `${JSON.stringify(
      {
        generatedAt: now.toISOString(),
        policy:
          "Verified 3-county newsroom alerts publish to data/newsroom/automated-news.json with explicit automated-intake provenance; scholarly and agency page fingerprints queue here for deep corpus review.",
        automatedNewsroomPublishedCount: mergedAutomated.length,
        automatedAddedThisRun: acceptedNewItems.length,
        totalCandidates: scholarlyAndWatchCandidates.length,
        candidates: scholarlyAndWatchCandidates,
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  console.log(
    `Daily newsroom intake complete: ${acceptedNewItems.length} new 3-county articles added (${mergedAutomated.length} total automated newsroom items; ${feedDiagnostics.filter((d) => d.status === "ok").length}/${feedDiagnostics.length} feeds reachable).`,
  );

  return automatedPayload;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await runDailyNewsroomUpdate();
}
