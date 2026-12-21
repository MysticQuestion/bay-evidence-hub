#!/usr/bin/env node
/**
 * Bay Evidence — Automated Major Investigation Release Alert Dispatcher
 *
 * Formats a stone-paper & editorial-brick release bulletin for a newly published
 * Bay Evidence report or Follow-the-Money investigation and sends either an
 * editor preview (default) or a full subscriber broadcast via Resend.
 *
 * Usage:
 *   node scripts/send-investigation-alert.mjs [--slug=<report-slug>] [--send-preview] [--send-subscribers]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPORTS_TS_PATH = path.join(ROOT, "src", "lib", "reports", "december-2026-reports.ts");
const SENT_LEDGER_PATH = path.join(ROOT, "data", "digests", "sent-investigation-alerts.json");

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function loadStaticReports() {
  const src = fs.readFileSync(REPORTS_TS_PATH, "utf8");
  const slugMatches = [...src.matchAll(/\bslug:\s*"([^"]+)"/g)];
  const reports = [];

  for (let i = 0; i < slugMatches.length; i += 1) {
    const start = slugMatches[i].index;
    const end = i + 1 < slugMatches.length ? slugMatches[i + 1].index : src.length;
    const block = src.slice(start, end);
    const getStr = (field) => {
      const m = block.match(new RegExp(`\\b${field}:\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`));
      return m ? m[1].replace(/\\"/g, '"') : "";
    };
    reports.push({
      slug: slugMatches[i][1],
      number: getStr("number"),
      series: getStr("series") || "Evidence Brief",
      publishedDate: getStr("publishedDate"),
      displayDate: getStr("displayDate"),
      status: getStr("status"),
      title: getStr("title"),
      subtitle: getStr("subtitle"),
      summary: getStr("summary"),
      geography: getStr("geography"),
      url: `https://bayevidence.com/reports/${slugMatches[i][1]}`,
    });
  }
  return reports;
}

function buildAlertHtml(report) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(report.title)} · Bay Evidence</title>
</head>
<body style="margin:0;padding:24px 12px;background:#f4efe6;color:#1c1916;font-family:system-ui,-apple-system,Segoe UI,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#f7f3ec;border:1px solid #d8cfc0;border-top:3px solid #8a3d2c;">
    <tr>
      <td style="padding:26px 28px 18px;border-bottom:2px solid #1c1916;">
        <div style="font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#8a3d2c;">
          New Bay Evidence Release &middot; ${escapeHtml(report.series)} No. ${escapeHtml(report.number)}
        </div>
        <h1 style="margin:10px 0 8px;font-family:Georgia,serif;font-size:28px;line-height:1.14;color:#1c1916;">
          ${escapeHtml(report.title)}
        </h1>
        <p style="margin:0;font-family:Georgia,serif;font-size:16px;font-style:italic;line-height:1.5;color:#4a433c;">
          ${escapeHtml(report.subtitle)}
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:22px 28px;">
        <div style="border-left:2px solid #8a3d2c;padding-left:12px;margin-bottom:16px;font-size:12px;color:#4a433c;">
          <strong>Geography:</strong> ${escapeHtml(report.geography)}<br/>
          <strong>Evidence status:</strong> ${escapeHtml(report.status)}
        </div>
        <p style="margin:0 0 18px;font-size:14px;line-height:1.65;color:#2b2622;">
          ${escapeHtml(report.summary)}
        </p>
        <a href="${escapeHtml(report.url)}" style="display:inline-block;background:#8a3d2c;color:#f7f3ec;padding:11px 20px;font-size:13px;font-weight:600;text-decoration:none;">
          Read full investigation &amp; primary sources &rarr;
        </a>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 28px;background:#ebe4d8;font-size:12px;line-height:1.55;color:#4a433c;">
        Bay Evidence &middot; Edited by Eric-Michael Wilson, II &middot; West Oakland, CA<br/>
        Reply with &ldquo;Unsubscribe&rdquo; at any time to opt out of release notices.
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildAlertText(report) {
  return [
    `NEW BAY EVIDENCE INVESTIGATION — ${report.series.toUpperCase()} NO. ${report.number}`,
    report.title,
    report.subtitle,
    "",
    `Geography: ${report.geography}`,
    `Evidence status: ${report.status}`,
    "",
    report.summary,
    "",
    `Read online & print/PDF edition: ${report.url}`,
    "",
    "— Eric-Michael Wilson, II · Bay Evidence (https://bayevidence.com)",
    "Reply 'Unsubscribe' to opt out.",
  ].join("\n");
}

async function fetchSubscribers() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const audienceId = process.env.RESEND_AUDIENCE_ID?.trim();
  if (!apiKey || !audienceId) return [];
  const res = await fetch(
    `https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`,
    { headers: { Authorization: `Bearer ${apiKey}` } },
  );
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.data ?? [])
    .filter((c) => !c.unsubscribed && typeof c.email === "string")
    .filter((c) => !c.last_name || String(c.last_name).includes("major_investigations"))
    .map((c) => c.email);
}

const args = process.argv.slice(2);
const requestedSlug = args.find((a) => a.startsWith("--slug="))?.split("=")[1];
const sendPreview = args.includes("--send-preview");
const sendSubscribers = args.includes("--send-subscribers");

const allReports = loadStaticReports();
const sentLedger = fs.existsSync(SENT_LEDGER_PATH)
  ? JSON.parse(fs.readFileSync(SENT_LEDGER_PATH, "utf8"))
  : { alertedSlugs: [] };
const alertedSet = new Set(sentLedger.alertedSlugs ?? []);

const targetReports = requestedSlug
  ? allReports.filter((r) => r.slug === requestedSlug)
  : allReports.filter((r) => !alertedSet.has(r.slug));

if (targetReports.length === 0) {
  console.log("No new un-alerted investigation slugs detected.");
  process.exit(0);
}

const apiKey = process.env.RESEND_API_KEY?.trim();
const from =
  process.env.RESEND_FROM_EMAIL?.trim() || "Bay Evidence Desk <digest@bayevidence.com>";
const editorEmail =
  process.env.BAY_EVIDENCE_EDITOR_EMAIL?.trim() || "editor@bayevidence.com";

for (const report of targetReports) {
  console.log(`Prepared Major Investigation Alert for: ${report.slug} ("${report.title}")`);
  if (!apiKey || (!sendPreview && !sendSubscribers)) {
    console.log("RESEND_API_KEY not configured or dry-run mode; skipping outbound HTTP call.");
    continue;
  }

  const recipients = sendSubscribers
    ? await fetchSubscribers()
    : [editorEmail];
  const targets = recipients.length > 0 ? recipients : [editorEmail];
  const subject = sendSubscribers
    ? `New Investigation: ${report.title} · Bay Evidence`
    : `[PREVIEW] New Investigation: ${report.title} · Bay Evidence`;

  for (const to of targets) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: editorEmail,
        subject,
        html: buildAlertHtml(report),
        text: buildAlertText(report),
      }),
    });
  }

  if (sendSubscribers && !alertedSet.has(report.slug)) {
    alertedSet.add(report.slug);
  }
}

if (sendSubscribers) {
  fs.mkdirSync(path.dirname(SENT_LEDGER_PATH), { recursive: true });
  fs.writeFileSync(
    SENT_LEDGER_PATH,
    `${JSON.stringify({ updatedAt: new Date().toISOString(), alertedSlugs: [...alertedSet] }, null, 2)}\n`,
    "utf8",
  );
}
