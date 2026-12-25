#!/usr/bin/env node
/**
 * Bay Evidence — Monthly Newsletter PDF builder
 *
 * Reads one issue file (data/newsletters/YYYY-MM.json), checks it, and writes:
 *   public/newsletters/bay-evidence-monthly-newsletter-<month>-<year>.pdf
 *   public/newsletters/bay-evidence-monthly-newsletter-<month>-<year>.jpg  (cover preview)
 *   data/newsletters/index.json                                            (list the site reads)
 *
 * Usage:
 *   npm run newsletter:build -- --period=2027-01
 *   npm run newsletter:build -- --period=2027-01 --check   (validate the issue file only)
 *
 * Needs Playwright with Chromium, and `pdftoppm` (poppler) for the cover preview. Playwright is
 * not a site dependency: install it globally, or set PLAYWRIGHT_MODULE to its path.
 * Editorial steps are in docs/MONTHLY_NEWSLETTER.md.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const DATA_DIR = path.join(ROOT, "data", "newsletters");
const OUT_DIR = path.join(ROOT, "public", "newsletters");
const INDEX_PATH = path.join(DATA_DIR, "index.json");

const GREEN = "#17463a";
const PUBLISHER = "Citizens Transparency Institute · Saga Solutions Research";

const args = process.argv.slice(2);
const period = args.find((a) => a.startsWith("--period="))?.split("=")[1];
if (!/^\d{4}-\d{2}$/.test(period ?? "")) {
  console.error("Pass the issue month, for example --period=2027-01");
  process.exit(1);
}

const issue = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `${period}.json`), "utf8"));

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

function directoryItems(data) {
  return data.directory.sections.flatMap((s) => s.groups.flatMap((g) => g.items));
}

function validate(data) {
  const problems = [];
  const used = new Set();
  const checkRefs = (where, refs = []) => {
    for (const ref of refs) {
      used.add(ref);
      if (!data.sources[ref]) problems.push(`${where}: unknown source "${ref}"`);
    }
  };
  const requireRefs = (where, refs) => {
    if (!refs?.length) problems.push(`${where}: needs at least one source`);
    checkRefs(where, refs);
  };

  if (data.period !== period) problems.push(`period is "${data.period}", expected "${period}"`);
  data.figures.forEach((f) => requireRefs(`figure "${f.value}"`, f.refs));
  data.briefs.forEach((r) => r.items.forEach((i) => requireRefs(`brief "${i.title}"`, i.refs)));
  data.reports.forEach((i) => {
    if (!i.url.startsWith("https://bayevidence.com/"))
      problems.push(`report "${i.title}": bad link`);
  });
  data.memos.forEach((m) => requireRefs(`memo "${m.title}"`, m.refs));
  data.lookingAhead.forEach((l) => requireRefs(`looking ahead "${l.when}"`, l.refs));

  let previous = "";
  for (const entry of data.calendar) {
    requireRefs(`calendar "${entry.title}"`, entry.refs);
    for (const value of [entry.date, entry.endDate].filter(Boolean)) {
      const parsed = new Date(`${value}T12:00:00Z`);
      if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value)
        problems.push(`calendar "${entry.title}": bad date ${value}`);
    }
    if (entry.date < previous) problems.push(`calendar "${entry.title}": out of date order`);
    previous = entry.date;
  }

  for (const item of directoryItems(data)) {
    if (!["current", "carried"].includes(item.checked))
      problems.push(`directory "${item.name}": "checked" must be "current" or "carried"`);
    if (item.checked === "current") requireRefs(`directory "${item.name}"`, item.refs);
    if (!item.contact) problems.push(`directory "${item.name}": needs a contact`);
    checkRefs(`directory "${item.name}"`, item.refs);
  }
  for (const key of Object.keys(data.sources)) {
    if (!used.has(key)) problems.push(`source "${key}" is never cited`);
    if (!/^https:\/\//.test(data.sources[key].url)) problems.push(`source "${key}": needs https`);
  }
  return problems;
}

const problems = validate(issue);
if (problems.length) {
  console.error(`Issue ${period} has ${problems.length} problem(s):`);
  problems.forEach((p) => console.error(`- ${p}`));
  process.exit(1);
}
console.log(
  `Issue ${period} is valid: ${issue.briefs.flatMap((r) => r.items).length} briefs, ` +
    `${issue.memos.length} memos, ${issue.calendar.length} dates, ` +
    `${directoryItems(issue).length} directory listings, ${Object.keys(issue.sources).length} sources.`,
);
if (args.includes("--check")) process.exit(0);

// ---------------------------------------------------------------------------
// HTML
// ---------------------------------------------------------------------------

const esc = (v = "") =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/** Body copy: keep dates on one line and make phone numbers dialable. */
const prose = (v) =>
  esc(v)
    .replace(
      /\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d)/g,
      "$1\u00a0$2",
    )
    .replace(/\b(\d{3})-(\d{3})-(\d{4})\b/g, '<a class="phone" href="tel:$1$2$3">$1-$2-$3</a>');

const font = (file, family, weight, style = "normal") => {
  const data = fs.readFileSync(path.join(HERE, "fonts", file)).toString("base64");
  return `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};src:url(data:font/woff2;base64,${data}) format("woff2")}`;
};

// Number sources in the order a reader first meets them.
const sourceNumbers = new Map();
const cite = (refs = []) => {
  if (!refs.length) return "";
  const links = refs.map((ref) => {
    if (!sourceNumbers.has(ref)) sourceNumbers.set(ref, sourceNumbers.size + 1);
    const n = sourceNumbers.get(ref);
    return `<a href="#source-${n}" aria-label="Source ${n}">${n}</a>`;
  });
  return `<sup class="cite">${links.join(", ")}</sup>`;
};

const formatDate = (iso, options) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(
    new Date(`${iso}T12:00:00Z`),
  );

/** Bridge, skyline and rooftops, drawn as line art for the repeating header band. */
function bandSvg() {
  const line = `class="l"`;
  const cable = (x1, x2, top, deck) =>
    `<path ${line} d="M${x1} ${top}Q${(x1 + x2) / 2} ${deck + 6} ${x2} ${top}"/>`;
  const hangers = (x1, x2) =>
    Array.from({ length: 11 }, (_, i) => {
      const t = (i + 1) / 12;
      const x = x1 + (x2 - x1) * t;
      const y = 14 + 4 * t * (1 - t) * 19;
      return `<path class="l thin" d="M${x.toFixed(1)} ${y.toFixed(1)}V46"/>`;
    }).join("");
  const tower = (x) =>
    `<path class="l thick" d="M${x - 3} 54V12M${x + 3} 54V12M${x - 3} 20h6M${x - 3} 30h6"/>`;
  const buildings = [
    [560, 30, 16],
    [580, 22, 12],
    [596, 34, 14],
    [614, 16, 14],
    [632, 26, 18],
    [654, 32, 12],
    [690, 20, 16],
    [710, 30, 18],
  ]
    .map(([x, y, w]) => `<path ${line} d="M${x} 54V${y}h${w}V54"/>`)
    .join("");
  const homes = [740, 766, 792]
    .map((x) => `<path ${line} d="M${x} 54V42l9-8 9 8V54M${x + 6} 54v-7h6v7"/>`)
    .join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="134 0 682 62" width="682" height="62">` +
    `<style>.l{fill:none;stroke:#a9cbbd;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}.thin{stroke-opacity:.55}.thick{stroke-width:2}</style>` +
    `<rect width="816" height="62" fill="${GREEN}"/>` +
    `<path ${line} d="M0 54H816M250 46H550"/>` +
    cable(330, 470, 14, 46) +
    hangers(330, 470) +
    `<path ${line} d="M250 46L330 14M550 46L470 14"/>` +
    tower(330) +
    tower(470) +
    `<path ${line} d="M672 54L678 8L684 54"/>` +
    buildings +
    homes +
    `</svg>`
  );
}

const css = `
${font("merriweather-latin-400-normal.woff2", "Merriweather", 400)}
${font("merriweather-latin-700-normal.woff2", "Merriweather", 700)}
${font("merriweather-latin-400-italic.woff2", "Merriweather", 400, "italic")}
${font("montserrat-latin-400-normal.woff2", "Montserrat", 400)}
${font("montserrat-latin-600-normal.woff2", "Montserrat", 600)}
${font("montserrat-latin-700-normal.woff2", "Montserrat", 700)}
${font("playfair-display-latin-700-normal.woff2", "Playfair Display", 700)}
@page{
  size:8.5in 11in;margin:.92in .7in .8in;
  @top-left-corner{content:"";background:${GREEN};margin-bottom:.27in}
  @top-right-corner{content:"";background:${GREEN};margin-bottom:.27in}
  @top-center{content:"";width:100%;margin-bottom:.27in;background:${GREEN} url("data:image/svg+xml,${encodeURIComponent(bandSvg())}") center/100% .65in no-repeat}
  @bottom-left{content:"Bay Evidence · A Citizens Transparency Institute publication\\A Research and production by Saga Solutions Research";white-space:pre;width:75%;text-align:left;vertical-align:top;border-top:.75pt solid #9aa39f;padding-top:6pt;margin-top:.2in;font:400 6.6pt/1.45 Montserrat;color:#4a524e}
  @bottom-right{content:"${esc(issue.periodLabel)}\\A Page " counter(page) " of " counter(pages);white-space:pre;width:25%;text-align:right;vertical-align:top;border-top:.75pt solid #9aa39f;padding-top:6pt;margin-top:.2in;font:600 6.6pt/1.45 Montserrat;color:#4a524e}
}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:400 8.9pt/1.55 Merriweather,Georgia,serif;color:#161a18}
a{color:inherit;text-decoration:none}
.phone{white-space:nowrap}
h1,h2,h3,h4,p,ul,ol,dl,dd{margin:0;padding:0}
h2,h3,h4{break-after:avoid}
p{orphans:3;widows:3}
.sans,.label,.status,.kind{font-family:Montserrat,Arial,sans-serif}
.label{font-weight:700;font-size:6.9pt;letter-spacing:.13em;text-transform:uppercase;color:${GREEN}}
.cite{white-space:nowrap;font:600 5.8pt/1 Montserrat;color:${GREEN};margin-left:1.5pt;vertical-align:super}
.title{display:grid;grid-template-columns:1fr auto;column-gap:18pt;align-items:end}
.title h1{font:700 32pt/1.04 Montserrat;letter-spacing:.055em;text-transform:uppercase;color:${GREEN};margin-top:7pt}
.title .when{text-align:right;font:700 13pt/1.25 Montserrat;color:#161a18}
.title .when small{display:block;font:400 7.2pt/1.6 Montserrat;color:#4a524e}
.deck{margin-top:11pt;padding:10pt 0 11pt;border-top:1.6pt solid #161a18;border-bottom:.75pt solid #9aa39f}
.deck h2{text-wrap:balance;font:700 19pt/1.2 "Playfair Display",Georgia,serif}
.deck p{font-style:italic;font-size:9.4pt;margin-top:5pt;color:#333b37}
.credit{display:flex;justify-content:space-between;font:600 6.7pt/1.4 Montserrat;letter-spacing:.05em;text-transform:uppercase;color:#4a524e;padding-top:6pt}
.front{display:grid;grid-template-columns:1.18fr .82fr;gap:22pt;margin-top:15pt}
.front .lead p{font-size:10.1pt;line-height:1.62;margin-bottom:8pt}
.front .contents{margin-top:12pt}
.contents ol{list-style:none;border-top:.75pt solid #9aa39f;margin-top:5pt}
.contents li{display:flex;gap:9pt;border-bottom:.5pt solid #cfd5d2;padding:4.6pt 0;font:400 8.2pt/1.4 Montserrat}
.contents b{color:${GREEN};width:78pt;flex:none;font-weight:700}
.numbers{border:.75pt solid #9aa39f;background:#f4f6f5;padding:11pt 13pt}
.numbers>div:not(.label){padding:8pt 0;border-top:.5pt solid #cfd5d2}
.numbers>.label+div{border-top:0!important;padding-top:5pt!important}
.numbers strong{display:block;font:700 20pt/1.1 "Playfair Display",Georgia,serif;font-variant-numeric:lining-nums;color:${GREEN}}
.numbers span{font:400 7.9pt/1.45 Montserrat}
.urgent{margin-top:14pt;background:${GREEN};color:#fff;padding:9pt 13pt;display:grid;grid-template-columns:repeat(4,1fr);gap:12pt;break-inside:avoid}
.urgent strong{display:block;font:700 13.5pt/1.25 Montserrat;white-space:nowrap}
.urgent span{font:400 7pt/1.4 Montserrat}
section.part{break-before:page}
section.part.flow{break-before:auto;margin-top:18pt}
.part>header{break-inside:avoid;border-bottom:1.6pt solid #161a18;padding-bottom:6pt;margin-bottom:11pt;break-after:avoid}
.part>header h2{font:700 21pt/1.15 "Playfair Display",Georgia,serif;margin-top:2pt}
.part>header p{font:400 8pt/1.5 Montserrat;color:#4a524e;margin-top:4pt}
.region{margin-bottom:12pt}
.region>h3{font:700 9pt/1.3 Montserrat;letter-spacing:.09em;text-transform:uppercase;color:#fff;background:#161a18;padding:4pt 8pt;margin-bottom:8pt}
.briefs{columns:2;column-gap:20pt}
.brief{break-inside:avoid;padding-bottom:9pt}
.status{font-weight:700;font-size:6.4pt;letter-spacing:.1em;text-transform:uppercase;color:${GREEN}}
.brief h4{font:700 10pt/1.35 Merriweather;margin:1pt 0 3pt}
.brief p{font-size:8.5pt;line-height:1.55}
.more{color:${GREEN};text-decoration:underline;white-space:nowrap}
.memo{break-inside:avoid;border-top:.75pt solid #9aa39f;padding:10pt 0 13pt}
.part>header+.memo{border-top:0;padding-top:0}
.memo h3{font:700 13.5pt/1.3 Merriweather}
.memo .to{font:400 7.6pt/1.4 Montserrat;color:#4a524e;margin:2pt 0 6pt}
.memo .body p{margin-bottom:5pt}
.callouts{display:grid;grid-template-columns:repeat(3,1fr);gap:8pt;margin-top:5pt}
.callouts>div{border:.75pt solid #9aa39f;background:#f4f6f5;padding:7pt 9pt}
.callouts p{font:400 7.8pt/1.5 Montserrat;margin-top:2pt}
table{width:100%;border-collapse:collapse}
thead{display:table-header-group}
th{background:#161a18;color:#fff;text-align:left;font:700 6.8pt/1.3 Montserrat;letter-spacing:.09em;text-transform:uppercase;padding:4.5pt 7pt}
td{border-bottom:.5pt solid #b9c1bd;padding:5.4pt 7pt;vertical-align:top}
tr{break-inside:avoid}
.cal .day{width:78pt;font:700 9.4pt/1.3 Montserrat;color:${GREEN};white-space:nowrap}
.cal .day small{display:block;font:400 7pt/1.4 Montserrat;color:#4a524e}
.cal .kind{width:96pt;font-size:7.2pt;line-height:1.45}
.cal .kind b{display:block;font-weight:700}
.cal td p{font-size:8.2pt;line-height:1.5}
.cal td h4{font:700 9pt/1.4 Merriweather}
.ahead{margin-top:12pt;border:.75pt solid #9aa39f;background:#f4f6f5;padding:9pt 12pt;break-inside:avoid}
.ahead li{list-style:none;font-size:8.4pt;margin-top:4pt}
.ahead b{font-family:Montserrat;font-weight:700;display:inline-block;width:74pt}
.dir .county{margin-bottom:12pt}
.dir .county>h3{font:700 9pt/1.3 Montserrat;letter-spacing:.09em;text-transform:uppercase;color:#fff;background:#161a18;padding:4pt 8pt;margin-bottom:7pt}
.dir .cols{columns:2;column-gap:20pt}
.dir h4{font:700 7.2pt/1.3 Montserrat;letter-spacing:.11em;text-transform:uppercase;color:${GREEN};border-bottom:.75pt solid ${GREEN};padding-bottom:2pt;margin:0 0 4pt}
.dir .group{padding-bottom:8pt}
.entry{break-inside:avoid;padding-bottom:5.6pt}
.entry .row{display:flex;justify-content:space-between;gap:8pt;font:700 8pt/1.35 Montserrat}
.entry .row .tel{white-space:nowrap;text-align:right}
.entry p{font-size:7.7pt;line-height:1.46}
.first-entry{break-inside:avoid}
.note{font:400 7.8pt/1.5 Montserrat;border:.75pt solid #9aa39f;background:#f4f6f5;padding:7pt 10pt;margin:10pt 0 12pt}
.sources ol{list-style:none;columns:2;column-gap:20pt}
.sources li{break-inside:avoid;font-size:7.2pt;line-height:1.45;padding-bottom:5pt;padding-left:17pt;position:relative}
.sources li>b{position:absolute;left:0;font:700 7pt/1.5 Montserrat;color:${GREEN}}
.sources .class{font:600 5.8pt/1.4 Montserrat;letter-spacing:.08em;text-transform:uppercase;color:#4a524e}
.sources a{color:${GREEN};overflow-wrap:anywhere;text-decoration:underline;text-decoration-thickness:.4pt}
.about{margin-top:8pt;font:400 7.2pt/1.5 Montserrat;color:#4a524e}
`;

const telLink = (contact) => {
  const first = contact.match(/\d{3}-\d{3}-\d{4}|^\d{3}\b/)?.[0];
  return first ? `<a href="tel:${first.replaceAll("-", "")}">${esc(contact)}</a>` : esc(contact);
};

const urgent = `<aside class="urgent" aria-label="Urgent help numbers">${issue.directory.urgent
  .map(
    (u) =>
      `<div><strong>${telLink(u.contact)}</strong><span>${esc(u.name)}${u.note ? ` (${esc(u.note)})` : ""}</span></div>`,
  )
  .join("")}</aside>`;

const partHeader = (label, title, text = "") =>
  `<header><div class="label">${esc(label)}</div><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ""}</header>`;

const front = `
<main>
<div class="title">
  <div><div class="label">Bay Evidence · Newsletter</div><h1>Monthly<br>Newsletter</h1></div>
  <div class="when">${esc(issue.periodLabel)}<small>Issue ${issue.issueNumber} · Version ${esc(issue.version)}</small><small>News through ${esc(issue.reviewedThrough)}</small></div>
</div>
<div class="deck"><h2>${esc(issue.headline)}</h2><p>${esc(issue.summary)}</p></div>
<div class="credit"><span>${esc(PUBLISHER)}</span><span>${esc(issue.geography)}</span></div>
<div class="front">
  <div class="lead">${issue.lead.map((p) => `<p>${prose(p)}</p>`).join("")}
    <div class="contents"><div class="label">In this issue</div><ol>
      <li><b>News briefs</b><span>What happened, county by county</span></li>
      <li><b>Memos</b><span>What we know, what we don’t, what to watch</span></li>
      <li><b>Dates</b><span>Deadlines, meetings and events</span></li>
      <li><b>Help directory</b><span>Shelter, legal help and food, at the back</span></li>
    </ol></div>
  </div>
  <aside class="numbers"><div class="label">By the numbers</div>${issue.figures
    .map(
      (f) =>
        `<div><strong>${esc(f.value)}</strong><span>${esc(f.label)}${cite(f.refs)}</span></div>`,
    )
    .join("")}</aside>
</div>
${urgent}
<p class="about">Prepared with AI assistance from the sources listed inside. Print and share it freely, unaltered. Corrections and event listings: editor@bayevidence.com. Past issues: bayevidence.com/newsletters.</p>`;

const briefs = `<section class="part">${partHeader("News briefs", "What happened", "The label above each item shows how far it has gone. A proposal is not a decision, and an approval is not money spent.")}
${issue.briefs
  .map(
    (r) =>
      `<div class="region"><h3>${esc(r.region)}</h3><div class="briefs">${r.items
        .map(
          (i) =>
            `<article class="brief"><div class="status">${esc(i.status)}</div><h4>${esc(i.title)}</h4><p>${prose(i.text)}${cite(i.refs)}</p></article>`,
        )
        .join("")}</div></div>`,
  )
  .join("")}
<div class="region"><h3>From Bay Evidence</h3><div class="briefs">${issue.reports
  .map(
    (i) =>
      `<article class="brief"><h4><a href="${esc(i.url)}">${esc(i.title)}</a></h4><p>${esc(i.text)} <a class="more" href="${esc(i.url)}">Read it online</a></p></article>`,
  )
  .join("")}</div></div></section>`;

const memos = `<section class="part">${partHeader("Memos", "What it means")}
${issue.memos
  .map(
    (m) =>
      `<article class="memo"><h3>${esc(m.title)}</h3><p class="to">For: ${esc(m.to)}</p><div class="body">${m.body
        .map((p, i) => `<p>${prose(p)}${i === m.body.length - 1 ? cite(m.refs) : ""}</p>`)
        .join("")}</div><div class="callouts">
        <div><div class="label">What we know</div><p>${prose(m.known)}</p></div>
        <div><div class="label">What we don’t</div><p>${prose(m.unknown)}</p></div>
        <div><div class="label">What to watch</div><p>${prose(m.watch)}</p></div></div></article>`,
  )
  .join("")}</section>`;

const dayCell = (e) => {
  const short = { month: "short", day: "numeric" };
  const weekday = { weekday: "long" };
  const range = e.endDate
    ? `${formatDate(e.date, short)}–${formatDate(e.endDate, { day: "numeric" })}`
    : formatDate(e.date, short);
  const days = e.endDate
    ? `${formatDate(e.date, { weekday: "short" })}–${formatDate(e.endDate, { weekday: "short" })}`
    : formatDate(e.date, weekday);
  return `${esc(range)}<small>${esc(days)}</small>`;
};

const calendar = `<section class="part">${partHeader("Dates", "Deadlines, meetings and events", "Meetings move and get canceled. Check the host’s page before you go.")}
<table class="cal"><thead><tr><th>Date</th><th>Type and place</th><th>Details</th></tr></thead><tbody>${issue.calendar
  .map(
    (e) =>
      `<tr><td class="day">${dayCell(e)}</td><td class="kind"><b>${esc(e.kind)}</b>${esc(e.place)}</td><td><h4>${esc(e.title)}</h4><p>${prose(e.text)}${cite(e.refs)}</p></td></tr>`,
  )
  .join("")}</tbody></table>
<div class="ahead"><div class="label">Looking ahead</div><ul>${issue.lookingAhead
  .map((l) => `<li><b>${esc(l.when)}</b>${esc(l.text)}${cite(l.refs)}</li>`)
  .join("")}</ul></div></section>`;

const entry = (i) => {
  const mark = i.checked === "current" ? "●" : "○";
  return `<div class="entry"><div class="row"><span>${mark} ${esc(i.name)}</span><span class="tel">${telLink(i.contact)}</span></div><p>${prose(i.detail)}${cite(i.refs)}</p></div>`;
};

const directory = `<section class="part dir">${partHeader("Local help directory", "Where to turn")}
${urgent}<p class="note">${esc(issue.directory.reviewNote)}<br>${esc(issue.directory.moreHelp)}</p>
${issue.directory.sections
  .map(
    (s) =>
      `<div class="county"><h3>${esc(s.name)}</h3><div class="cols">${s.groups
        .map(
          (g) =>
            `<div class="group"><div class="first-entry"><h4>${esc(g.name)}</h4>${entry(g.items[0])}</div>${g.items.slice(1).map(entry).join("")}</div>`,
        )
        .join("")}</div></div>`,
  )
  .join("")}
</section>`;

const sources = `<section class="sources part flow">${partHeader("Sources", "Where this comes from", issue.sourceNote)}
<ol>${[...sourceNumbers]
  .map(([key, n]) => {
    const s = issue.sources[key];
    const label = s.url.replace(/^https:\/\/(www\.)?/, "");
    const shown = label.length > 50 ? `${label.slice(0, 49)}…` : label;
    return `<li id="source-${n}"><b>${n}</b><span class="class">${esc(s.class)}</span><br>${esc(s.text)}.<br><a href="${esc(s.url)}">${esc(shown)}</a></li>`;
  })
  .join("")}</ol>
</section>`;

const title = `Bay Evidence Monthly Newsletter — ${issue.periodLabel}`;
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style></head><body>${front}${briefs}${memos}${calendar}${sources}${directory}</main></body></html>`;

// ---------------------------------------------------------------------------
// PDF
// ---------------------------------------------------------------------------

/** Chromium writes only a title. Append an updated Info dictionary (a standard incremental save). */
function withMetadata(pdf, info) {
  const text = pdf.toString("latin1");
  const trailer = text.slice(text.lastIndexOf("trailer"));
  const size = Number(trailer.match(/\/Size (\d+)/)?.[1]);
  const root = trailer.match(/\/Root (\d+ \d+ R)/)?.[1];
  const prev = Number(trailer.match(/startxref\s+(\d+)/)?.[1]);
  if (!size || !root || !prev) throw new Error("Unexpected PDF trailer; metadata was not written.");
  const utf16 = (value) =>
    `<FEFF${[...Buffer.from(value, "utf16le").swap16()].map((b) => b.toString(16).padStart(2, "0")).join("")}>`;
  const stamp = `(D:${issue.publishedDate.replaceAll("-", "")}000000Z)`;
  const entries = Object.entries(info)
    .map(([k, v]) => `/${k} ${utf16(v)}`)
    .join("\n");
  const start = pdf.length + 1;
  const object = `${size} 0 obj\n<<${entries}\n/CreationDate ${stamp}\n/ModDate ${stamp}>>\nendobj\n`;
  const xref =
    `xref\n${size} 1\n${String(start).padStart(10, "0")} 00000 n \n` +
    `trailer\n<</Size ${size + 1}\n/Root ${root}\n/Info ${size} 0 R\n/Prev ${prev}>>\n` +
    `startxref\n${start + object.length}\n%%EOF\n`;
  return Buffer.concat([pdf, Buffer.from(`\n${object}${xref}`, "latin1")]);
}

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");

const month = formatDate(`${period}-01`, { month: "long" }).toLowerCase();
const basename = `bay-evidence-monthly-newsletter-${month}-${period.slice(0, 4)}`;
const pdfPath = path.join(OUT_DIR, `${basename}.pdf`);
fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
    outline: true,
  });
  fs.writeFileSync(
    pdfPath,
    withMetadata(pdf, {
      Title: title,
      Subject: issue.headline,
      Author: PUBLISHER,
      Keywords:
        "Bay Area, homelessness, housing, Alameda County, Contra Costa County, San Francisco, newsletter, help directory",
      Creator: "Bay Evidence newsletter builder",
      Producer: "Chromium / Skia PDF",
    }),
  );
} finally {
  await browser.close();
}

execFileSync("pdftoppm", [
  "-jpeg",
  "-r",
  "50",
  "-f",
  "1",
  "-l",
  "1",
  "-singlefile",
  pdfPath,
  path.join(OUT_DIR, basename),
]);
const pageCount = Number(
  execFileSync("pdfinfo", [pdfPath], { encoding: "utf8" }).match(/Pages:\s+(\d+)/)[1],
);

const existing = fs.existsSync(INDEX_PATH)
  ? JSON.parse(fs.readFileSync(INDEX_PATH, "utf8")).issues
  : [];
const record = {
  period,
  periodLabel: issue.periodLabel,
  issueNumber: issue.issueNumber,
  version: issue.version,
  publishedDate: issue.publishedDate,
  reviewedThrough: issue.reviewedThrough,
  headline: issue.headline,
  summary: issue.summary,
  pages: pageCount,
  sizeKb: Math.round(fs.statSync(pdfPath).size / 1024),
  pdfUrl: `/newsletters/${basename}.pdf`,
  coverUrl: `/newsletters/${basename}.jpg`,
};
const issues = [record, ...existing.filter((i) => i.period !== period)].sort((a, b) =>
  b.period.localeCompare(a.period),
);
fs.writeFileSync(INDEX_PATH, `${JSON.stringify({ issues }, null, 2)}\n`);
console.log(`Wrote ${path.relative(ROOT, pdfPath)} (${pageCount} pages, ${record.sizeKb} KB).`);
