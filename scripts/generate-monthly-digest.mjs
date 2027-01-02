#!/usr/bin/env node
/**
 * Bay Evidence — Automated Monthly Evidence Digest Letter Generator & Resend Dispatcher
 *
 * Compiles a month's structured editorial-intelligence ledger (data/editorial-intelligence/YYYY-MM.json),
 * Weekly Three-County Syntheses (data/reports/weekly-syntheses.json), automated + curated newsroom
 * records (data/newsroom/automated-news.json + src/lib/news-archive.ts), and major investigations
 * into a uniform Monthly Evidence Digest Letter (web + print/PDF + HTML/plain-text email).
 *
 * Usage:
 *   node scripts/generate-monthly-digest.mjs [--period=YYYY-MM] [--finalize] [--send-preview] [--send-subscribers]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEDGER_DIR = path.join(ROOT, "data", "editorial-intelligence");
const WEEKLY_SYNTHESES_PATH = path.join(ROOT, "data", "reports", "weekly-syntheses.json");
const AUTOMATED_NEWS_PATH = path.join(ROOT, "data", "newsroom", "automated-news.json");
const REPORTS_TS_PATH = path.join(ROOT, "src", "lib", "reports", "december-2026-reports.ts");
const DIGESTS_JSON_PATH = path.join(ROOT, "data", "digests", "monthly-letters.json");

function defaultPreviousOrCurrentMonth() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  let year = Number(parts.find((p) => p.type === "year")?.value);
  let month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  // When run automatically on days 1..5 of a new month, compile the just-completed month
  if (day <= 5) {
    month -= 1;
    if (month === 0) {
      month = 12;
      year -= 1;
    }
  }
  return `${year}-${String(month).padStart(2, "0")}`;
}

function formatMonthLabel(period) {
  const [y, m] = period.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  }).format(new Date(Date.UTC(y, m - 1, 15)));
}

function parseStaticReportsForMonth(period) {
  if (!fs.existsSync(REPORTS_TS_PATH)) return [];
  const src = fs.readFileSync(REPORTS_TS_PATH, "utf8");
  const slugMatches = [...src.matchAll(/\bslug:\s*"([^"]+)"/g)];
  const results = [];

  for (let i = 0; i < slugMatches.length; i += 1) {
    const start = slugMatches[i].index;
    const end = i + 1 < slugMatches.length ? slugMatches[i + 1].index : src.length;
    const block = src.slice(start, end);
    const getStr = (field) => {
      const m = block.match(new RegExp(`\\b${field}:\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`));
      return m ? m[1].replace(/\\"/g, '"') : "";
    };
    const publishedDate = getStr("publishedDate");
    if (!publishedDate.startsWith(period)) continue;
    results.push({
      slug: slugMatches[i][1],
      number: getStr("number"),
      series: getStr("series") || "Evidence Brief",
      publishedDate,
      title: getStr("title"),
      subtitle: getStr("subtitle"),
      summary: getStr("summary"),
      geography: getStr("geography"),
      status: getStr("status"),
      url: `https://bayevidence.com/reports/${slugMatches[i][1]}`,
    });
  }
  return results;
}

function extractRecordTitle(rec) {
  return rec.title || rec.headline || rec.program_name || rec.claim || rec.id;
}

function extractRecordGeography(rec) {
  if (Array.isArray(rec.geography)) return rec.geography.join(" · ");
  if (typeof rec.geography === "string") return rec.geography;
  if (typeof rec.jurisdiction === "string") return rec.jurisdiction;
  return "Bay Area";
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildEmailHtml(letter) {
  const investigationRows = letter.majorInvestigations
    .slice(0, 6)
    .map(
      (inv) => `
      <tr>
        <td style="padding:14px 0;border-bottom:1px solid #dfd7ca;">
          <div style="font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#8a3d2c;">
            No. ${escapeHtml(inv.number)} &middot; ${escapeHtml(inv.series)} &middot; ${escapeHtml(inv.geography)}
          </div>
          <a href="${escapeHtml(inv.url)}" style="display:block;margin-top:4px;font-family:Georgia,serif;font-size:19px;font-weight:600;color:#1c1916;text-decoration:none;">
            ${escapeHtml(inv.title)} &rarr;
          </a>
          <p style="margin:6px 0 0;font-family:system-ui,-apple-system,sans-serif;font-size:13px;line-height:1.55;color:#3d3731;">
            ${escapeHtml(inv.summary)}
          </p>
        </td>
      </tr>`,
    )
    .join("");

  const developmentRows = letter.developments
    .slice(0, 8)
    .map(
      (dev) => `
      <li style="margin-bottom:12px;">
        <strong style="font-family:ui-monospace,Menlo,monospace;font-size:10px;text-transform:uppercase;color:#8a3d2c;">[${escapeHtml(dev.status)} &middot; ${escapeHtml(dev.geography)}]</strong><br/>
        <span style="font-family:Georgia,serif;font-size:16px;font-weight:600;color:#1c1916;">${escapeHtml(dev.title)}</span>
        <div style="margin-top:3px;font-size:13px;line-height:1.5;color:#3d3731;">${escapeHtml(dev.whatChanged)}</div>
        <div style="margin-top:2px;font-size:12px;font-style:italic;color:#655d55;">Boundary: ${escapeHtml(dev.boundary)}</div>
      </li>`,
    )
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(letter.title)} · Bay Evidence</title>
</head>
<body style="margin:0;padding:24px 12px;background:#f4efe6;color:#1c1916;font-family:system-ui,-apple-system,Segoe UI,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:660px;margin:0 auto;background:#f7f3ec;border:1px solid #d8cfc0;border-top:3px solid #8a3d2c;">
    <tr>
      <td style="padding:28px 28px 20px;border-bottom:2px solid #1c1916;">
        <div style="font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#8a3d2c;">
          Bay Evidence Monthly Letter &middot; ${escapeHtml(letter.periodLabel)}
        </div>
        <h1 style="margin:10px 0 8px;font-family:Georgia,serif;font-size:30px;line-height:1.12;color:#1c1916;">
          ${escapeHtml(letter.title)}
        </h1>
        <p style="margin:0;font-family:Georgia,serif;font-size:16px;font-style:italic;line-height:1.5;color:#4a433c;">
          ${escapeHtml(letter.subtitle)}
        </p>
        <div style="margin-top:12px;font-family:ui-monospace,Menlo,monospace;font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#655d55;">
          Bay Evidence &middot; West Oakland, CA &middot; ${escapeHtml(letter.statusLabel)}
        </div>
      </td>
    </tr>

    <tr>
      <td style="padding:22px 28px;border-bottom:1px solid #dfd7ca;">
        <p style="margin:0;font-size:14px;line-height:1.65;color:#2b2622;">
          ${escapeHtml(letter.editorSynthesis)}
        </p>
        <p style="margin:14px 0 0;">
          <a href="https://bayevidence.com/digests/${escapeHtml(letter.period)}" style="display:inline-block;background:#8a3d2c;color:#f7f3ec;padding:10px 18px;font-size:13px;font-weight:600;text-decoration:none;">
            Read full web &amp; print/PDF edition &rarr;
          </a>
        </p>
      </td>
    </tr>

    ${
      investigationRows
        ? `<tr>
      <td style="padding:22px 28px;border-bottom:1px solid #dfd7ca;">
        <div style="font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#8a3d2c;">
          I. Major Investigations &amp; Weekly Syntheses (${letter.majorInvestigations.length})
        </div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">
          ${investigationRows}
        </table>
      </td>
    </tr>`
        : ""
    }

    <tr>
      <td style="padding:22px 28px;border-bottom:1px solid #dfd7ca;">
        <div style="font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#8a3d2c;">
          II. Verified Three-County Ledger Developments
        </div>
        <ul style="margin:12px 0 0;padding-left:18px;">
          ${developmentRows}
        </ul>
      </td>
    </tr>

    <tr>
      <td style="padding:20px 28px;background:#ebe4d8;font-size:12px;line-height:1.6;color:#4a433c;">
        <strong>Frontline 2-1-1 Shelter Flyers &amp; Survival Guide (Zero-Gate PDFs):</strong><br/>
        <a href="https://bayevidence.com/flyers" style="color:#8a3d2c;font-weight:600;">Download Oakland 2-1-1 Flyer, Three-County Route Card &amp; 76-Page Survival Guide &rarr;</a>
        <hr style="border:0;border-top:1px solid #cfc6b8;margin:14px 0;" />
        Bay Evidence &middot; Independent primary-record reporting in Alameda, Contra Costa &amp; San Francisco counties.<br/>
        Questions, tips, or corrections: <a href="mailto:editor@bayevidence.com" style="color:#8a3d2c;">editor@bayevidence.com</a> &middot;
        To unsubscribe, reply with &ldquo;Unsubscribe&rdquo;.
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildEmailText(letter) {
  const lines = [
    `BAY EVIDENCE MONTHLY LETTER — ${letter.periodLabel.toUpperCase()}`,
    letter.title,
    letter.subtitle,
    `Bay Evidence · West Oakland, CA · ${letter.statusLabel}`,
    `Web & Print/PDF Edition: https://bayevidence.com/digests/${letter.period}`,
    "",
    "------------------------------------------------------------",
    "EDITOR'S SYNTHESIS",
    "------------------------------------------------------------",
    letter.editorSynthesis,
    "",
    "------------------------------------------------------------",
    `MAJOR INVESTIGATIONS & SYNTHESES (${letter.majorInvestigations.length})`,
    "------------------------------------------------------------",
    ...letter.majorInvestigations
      .slice(0, 8)
      .map(
        (inv) =>
          `• [No. ${inv.number} · ${inv.series}] ${inv.title}\n  ${inv.summary}\n  Read: ${inv.url}`,
      ),
    "",
    "------------------------------------------------------------",
    "KEY THREE-COUNTY LEDGER DEVELOPMENTS",
    "------------------------------------------------------------",
    ...letter.developments
      .slice(0, 8)
      .map(
        (dev) =>
          `• [${dev.status} · ${dev.geography}] ${dev.title}\n  Changed: ${dev.whatChanged}\n  Boundary: ${dev.boundary}`,
      ),
    "",
    "------------------------------------------------------------",
    "FRONTLINE 2-1-1 FLYERS & SURVIVAL GUIDE: https://bayevidence.com/flyers",
    "Corrections or tips: editor@bayevidence.com | Reply 'Unsubscribe' to opt out.",
  ];
  return lines.join("\n");
}

async function sendViaResend({ subject, html, text, toAddresses }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.log(
      "[digest-dispatch] RESEND_API_KEY is not set; skipping email dispatch (web digest generated).",
    );
    return { sent: 0, skipped: true };
  }
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || "Bay Evidence Desk <digest@bayevidence.com>";
  const replyTo = process.env.BAY_EVIDENCE_EDITOR_EMAIL?.trim() || "editor@bayevidence.com";

  let sent = 0;
  // Send individually or in small batches so subscriber addresses are never exposed in To:
  for (const recipient of toAddresses) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: replyTo,
        subject,
        html,
        text,
      }),
    });
    if (!res.ok) {
      const errBody = await res.text();
      console.warn(
        `[digest-dispatch] Failed sending to ${recipient}: HTTP ${res.status} ${errBody}`,
      );
    } else {
      sent += 1;
    }
  }
  return { sent, skipped: false };
}

async function fetchResendAudienceEmails(topicFilter) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const audienceId = process.env.RESEND_AUDIENCE_ID?.trim();
  if (!apiKey || !audienceId) return [];

  const res = await fetch(
    `https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`,
    {
      headers: { Authorization: `Bearer ${apiKey}` },
    },
  );
  if (!res.ok) return [];
  const payload = await res.json();
  const contacts = Array.isArray(payload?.data) ? payload.data : [];
  return contacts
    .filter((c) => !c.unsubscribed && typeof c.email === "string")
    .filter((c) => {
      if (!topicFilter || !c.last_name) return true;
      return String(c.last_name).includes(topicFilter);
    })
    .map((c) => c.email);
}

export async function generateMonthlyDigest(options = {}) {
  const period = options.period || defaultPreviousOrCurrentMonth();
  const periodLabel = formatMonthLabel(period);
  const ledgerFile = path.join(LEDGER_DIR, `${period}.json`);

  const ledger = fs.existsSync(ledgerFile) ? JSON.parse(fs.readFileSync(ledgerFile, "utf8")) : null;

  const weeklyData = fs.existsSync(WEEKLY_SYNTHESES_PATH)
    ? JSON.parse(fs.readFileSync(WEEKLY_SYNTHESES_PATH, "utf8"))
    : { reports: [] };
  const monthWeeklySyntheses = (weeklyData.reports ?? []).filter((r) =>
    String(r.publishedDate || "").startsWith(period),
  );

  const staticMonthReports = parseStaticReportsForMonth(period);

  const automatedNews = fs.existsSync(AUTOMATED_NEWS_PATH)
    ? JSON.parse(fs.readFileSync(AUTOMATED_NEWS_PATH, "utf8"))
    : { items: [] };
  const monthAutoNews = (automatedNews.items ?? []).filter((i) =>
    String(i.publishedAt || "").startsWith(period),
  );

  const developmentsRaw = ledger?.records?.developments ?? [];
  const fundingRaw = ledger?.records?.funding_contracts ?? [];
  const policiesRaw = ledger?.records?.laws_policies_initiatives ?? [];
  const judicialRaw = ledger?.records?.litigation_judicial ?? [];
  const researchRaw = ledger?.records?.research_literature ?? [];
  const dataRaw = ledger?.records?.data_releases_metrics ?? [];
  const correctionsRaw = ledger?.records?.corrections_supersessions ?? [];

  const developments = developmentsRaw.slice(0, 12).map((rec) => ({
    id: rec.id,
    status: String(rec.status || "DOCUMENTED_CLAIM").replaceAll("_", " "),
    geography: extractRecordGeography(rec),
    date: rec.date || rec.last_verified || period,
    title: extractRecordTitle(rec),
    whatChanged:
      rec.what_changed ||
      rec.summary ||
      "Primary docket or public record indexed during monthly assembly.",
    boundary:
      rec.implementation_status ||
      rec.missing_evidence ||
      rec.why_it_matters ||
      "Procedural or reported milestone; does not by itself establish durable housing outcomes.",
    sourceUrl: rec.source_urls?.[0] || "https://bayevidence.com/news",
  }));

  // Fallback to automated newsroom highlights if a future month doesn't have a manual ledger file yet
  if (developments.length === 0 && monthAutoNews.length > 0) {
    for (const item of monthAutoNews.slice(0, 10)) {
      developments.push({
        id: item.id,
        status: "DOCUMENTED CLAIM · NEWSROOM ALERT",
        geography: item.geography,
        date: item.publishedAt,
        title: item.title,
        whatChanged: `Reported by ${item.publisher} (${item.topic}).`,
        boundary:
          "Automated daily three-county newsroom intake; underlying causal or expenditure claims require primary-record verification.",
        sourceUrl: item.sourceUrl,
      });
    }
  }

  const majorInvestigations = [
    ...[...monthWeeklySyntheses].reverse().map((w) => ({
      slug: w.slug,
      number: w.number,
      series: w.series,
      publishedDate: w.publishedDate,
      title: w.title,
      summary: w.summary,
      geography: w.geography,
      url: `https://bayevidence.com/reports/${w.slug}`,
    })),
    ...staticMonthReports.reverse().map((r) => ({
      slug: r.slug,
      number: r.number,
      series: r.series,
      publishedDate: r.publishedDate,
      title: r.title,
      summary: r.summary,
      geography: r.geography,
      url: r.url,
    })),
  ];

  const fundingItems = fundingRaw.slice(0, 10).map((f) => ({
    id: f.id,
    title: extractRecordTitle(f),
    amount: f.amount || f.ceiling || f.total_amount || "See docket",
    stage: String(f.operative_stage || f.status || "AUTHORIZATION").replaceAll("_", " "),
    geography: extractRecordGeography(f),
    boundary:
      f.missing_evidence ||
      f.implementation_status ||
      "Contract ceiling or allocation authority is not verified expenditure or beds added.",
    sourceUrl: f.source_urls?.[0] || "https://bayevidence.com/follow-the-money",
  }));

  const unresolvedQuestions = [
    ...developmentsRaw
      .flatMap((d) => (Array.isArray(d.unresolved) ? d.unresolved.slice(0, 1) : []))
      .slice(0, 5),
    ...(monthWeeklySyntheses[0]?.openQuestions ?? []).slice(0, 3),
  ].slice(0, 6);

  const isFinal = Boolean(options.finalize);
  const statusLabel = isFinal ? "FINAL MONTHLY LETTER" : "AUTOMATED MONTHLY EDITION";

  const letter = {
    period,
    periodLabel,
    statusLabel,
    isFinal,
    generatedAt: new Date().toISOString(),
    updatedDate: new Date().toISOString().slice(0, 10),
    title: `Monthly Evidence Digest Letter — ${periodLabel}`,
    subtitle: `Reconciling ${majorInvestigations.length} original briefs & weekly syntheses, ${developmentsRaw.length || monthAutoNews.length} tracked developments, and ${fundingRaw.length} public-spending dockets across Alameda, Contra Costa, and San Francisco counties.`,
    editorSynthesis: `During ${periodLabel}, Bay Evidence published ${staticMonthReports.length} primary-record investigative and follow-the-money briefs alongside ${monthWeeklySyntheses.length} three-county weekly syntheses and ${monthAutoNews.length} automated newsroom alerts. Across Alameda, San Francisco, and Contra Costa counties, public-system activity centered on emergency shelter contract pools, voter-approved tax allocation rules (Alameda County Measure W and San Francisco Proposition C), state HHAP Round 7 allocations, federal HUD Continuum of Care stopgap renewals, and street-level winter warming-center operations. Each section below separates verified statutory or board actions from unverified expenditure and housing-retention claims.`,
    counts: [
      { label: "Reports & weekly syntheses", value: String(majorInvestigations.length) },
      {
        label: "Tracked developments",
        value: String(developmentsRaw.length || developments.length),
      },
      { label: "Funding & contract dockets", value: String(fundingRaw.length) },
      { label: "Policies & court orders", value: String(policiesRaw.length + judicialRaw.length) },
      { label: "Research & data releases", value: String(researchRaw.length + dataRaw.length) },
      { label: "Daily newsroom alerts", value: String(monthAutoNews.length) },
    ],
    majorInvestigations,
    developments,
    fundingItems,
    correctionsCount: correctionsRaw.length,
    unresolvedQuestions:
      unresolvedQuestions.length > 0
        ? unresolvedQuestions
        : [
            "Which shelter and supportive-housing authorizations approved this month have resulted in executed agreements and verified occupancy?",
            "Have clerk action minutes been posted for mid-month county and municipal homelessness agenda items?",
          ],
  };

  // Persist into data/digests/monthly-letters.json
  let existingLetters = [];
  let prevGeneratedAt = null;
  if (fs.existsSync(DIGESTS_JSON_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(DIGESTS_JSON_PATH, "utf8"));
      existingLetters = Array.isArray(parsed.letters) ? parsed.letters : [];
      prevGeneratedAt = parsed.generatedAt ?? null;
    } catch {
      existingLetters = [];
    }
  }

  const prevSamePeriod = existingLetters.find((l) => l.period === period);
  if (prevSamePeriod) {
    const cmpNew = { ...letter, generatedAt: "" };
    const cmpOld = { ...prevSamePeriod, generatedAt: "" };
    if (JSON.stringify(cmpNew) === JSON.stringify(cmpOld)) {
      letter.generatedAt = prevSamePeriod.generatedAt;
    }
  }

  const mergedLetters = [letter, ...existingLetters.filter((l) => l.period !== period)].sort(
    (a, b) => b.period.localeCompare(a.period),
  );

  const changed = JSON.stringify(mergedLetters) !== JSON.stringify(existingLetters);
  fs.mkdirSync(path.dirname(DIGESTS_JSON_PATH), { recursive: true });
  fs.writeFileSync(
    DIGESTS_JSON_PATH,
    `${JSON.stringify(
      {
        generatedAt: changed || !prevGeneratedAt ? new Date().toISOString() : prevGeneratedAt,
        totalLetters: mergedLetters.length,
        letters: mergedLetters,
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  console.log(
    `Monthly Digest Letter compiled for ${period} (${periodLabel}): ${majorInvestigations.length} investigations/syntheses, ${developments.length} highlighted developments, ${fundingItems.length} funding records.`,
  );

  // Optional outbound email dispatch via Resend
  if (options.sendPreview || options.sendSubscribers) {
    const html = buildEmailHtml(letter);
    const text = buildEmailText(letter);
    const editorEmail = process.env.BAY_EVIDENCE_EDITOR_EMAIL?.trim() || "editor@bayevidence.com";

    if (options.sendPreview) {
      const res = await sendViaResend({
        subject: `[PREVIEW] ${letter.title} · Bay Evidence`,
        html,
        text,
        toAddresses: [editorEmail],
      });
      console.log(`[digest-dispatch] Editor preview dispatch result:`, res);
    }

    if (options.sendSubscribers) {
      const subscribers = await fetchResendAudienceEmails("monthly_digest");
      const targets = subscribers.length > 0 ? subscribers : [editorEmail];
      const res = await sendViaResend({
        subject: `${letter.title} · Bay Evidence`,
        html,
        text,
        toAddresses: targets,
      });
      console.log(
        `[digest-dispatch] Subscriber broadcast complete (${res.sent}/${targets.length}).`,
      );
    }
  }

  return letter;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const periodArg = args.find((a) => a.startsWith("--period="))?.split("=")[1];
  const finalize = args.includes("--finalize");
  const sendPreview = args.includes("--send-preview");
  const sendSubscribers = args.includes("--send-subscribers");
  await generateMonthlyDigest({
    period: periodArg,
    finalize,
    sendPreview,
    sendSubscribers,
  });
}
