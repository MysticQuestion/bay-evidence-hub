import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { NEWS_ARCHIVE_LISTED } from "@/lib/news-archive";
import { BREAKING_DEVELOPMENTS } from "@/lib/breaking-developments";
import { PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";
import { SPEND_ROWS } from "@/lib/data/spending";
import { ALL_ONLINE_REPORTS } from "@/lib/reports/weekly-syntheses";
import {
  PUBLIC_FLYERS_AND_GUIDES,
  SPANISH_SERVICE_GUIDES,
  NEWSLETTER_DIGEST_ISSUES,
  INSTITUTIONAL_KITS,
} from "@/lib/publications-hub";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Bay Evidence — Investigative research on homelessness, housing, and public systems in the Bay Area",
      },
      {
        name: "description",
        content:
          "Bay Evidence follows public claims from announcement to appropriation, contract, implementation, observable result, and durable outcome across Bay Area homelessness and housing systems.",
      },
      {
        property: "og:title",
        content: "Bay Evidence — What happened after the announcement?",
      },
      {
        property: "og:description",
        content:
          "Independent primary-record reporting, public-spending ledgers, monthly digests, and frontline survival guides in the San Francisco Bay Area.",
      },
    ],
  }),
  component: HomePage,
});

const ACCOUNTABILITY_STAGES = [
  { label: "Announced", detail: "An institution says it will act." },
  { label: "Authorized", detail: "Law, policy, or administrative authority exists." },
  { label: "Funded", detail: "Money is appropriated, awarded, or budgeted." },
  { label: "Contracted", detail: "A provider or agency is formally responsible." },
  { label: "Implemented", detail: "The program, project, or service actually occurs." },
  { label: "Measured", detail: "Outputs and conditions are documented." },
  { label: "Durable", detail: "The result persists long enough to count as an outcome." },
] as const;

function HomePage() {
  const recentNews = [...NEWS_ARCHIVE_LISTED]
    .sort((a, b) => (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt))
    .slice(0, 6);

  const newestReports = [...ALL_ONLINE_REPORTS].reverse();
  const weeklyFeature = newestReports.find((report) => report.method === "authored");
  const latestBriefs = newestReports
    .filter((report) => report !== weeklyFeature)
    .slice(0, weeklyFeature ? 3 : 4);
  const totalReports = ALL_ONLINE_REPORTS.length + 2;

  return (
    <div className="bay-home">
      <section
        id="guias-en-espanol"
        lang="es"
        aria-labelledby="guias-label"
        className="border-b border-border bg-muted/40"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:gap-6">
          <p id="guias-label" className="shrink-0 text-sm font-semibold">
            Guías en español
          </p>
          <div className="grid flex-1 gap-2 md:grid-cols-2">
            {SPANISH_SERVICE_GUIDES.map((guide) => (
              <a
                key={guide.id}
                href={guide.downloadUrl}
                download={guide.downloadFilename}
                type="application/pdf"
                hrefLang="es"
                className="flex min-h-11 items-center gap-3 rounded-md border border-border bg-background px-3 py-2 text-sm font-semibold leading-snug hover:border-current hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Download className="size-4 shrink-0" aria-hidden="true" />
                <span>{guide.title}</span>
                <span className="ml-auto shrink-0 text-xs font-medium">Descargar PDF</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 1. Authoritative Investigative Mission Hero (dark black/blue surface in both themes) */}
      <section className="home-feature relative overflow-hidden border-b border-border bg-[#070f1d] text-[#f3f7fb]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.22) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.22fr)_minmax(19rem,.78fr)] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[.2em] text-[#7dd3fc]">
                <span className="inline-block h-2 w-2 rounded-full bg-[#38bdf8]" aria-hidden="true" />
                Independent investigative research · Bay Area public systems
              </div>
              <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[.98] tracking-[-.025em] !text-[#f3f7fb] md:text-7xl">
                What happened after the announcement?
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#d8e3ed] md:text-xl">
                Bay Evidence follows public claims beyond the press conference: from policy and
                appropriation to contracts, implementation, observable conditions, and durable
                outcomes across Alameda, San Francisco, and Contra Costa counties. When the record
                stops short, the missing proof stays visible.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/reports"
                  className="inline-flex min-h-12 items-center border border-[#f3f7fb] bg-[#f3f7fb] px-5 py-3 text-sm font-semibold text-[#070f1d] transition hover:bg-[#bae6fd]"
                >
                  Read investigations &amp; briefs →
                </Link>
                <Link
                  to="/newsroom"
                  className="inline-flex min-h-12 items-center border border-[#60a5fa]/50 bg-[#0d1d38]/70 px-5 py-3 text-sm font-semibold text-[#f3f7fb] transition hover:border-[#7dd3fc] hover:bg-[#152c54]"
                >
                  Open the live newsroom
                </Link>
                <Link
                  to="/funding-readiness"
                  className="inline-flex min-h-12 items-center border border-[#f3f7fb]/30 px-5 py-3 text-sm font-semibold text-[#f3f7fb] transition hover:border-[#f3f7fb]"
                >
                  For funders &amp; grants
                </Link>
              </div>
            </div>

            <aside className="border border-[#60a5fa]/30 bg-[#050a14]/85 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 border-b border-[#60a5fa]/20 pb-4">
                <img
                  src="/brand/bay-evidence-mark-transparent.svg"
                  alt=""
                  aria-hidden="true"
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0"
                />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[.18em] text-[#7dd3fc]">
                    The Bay Evidence test
                  </div>
                  <p className="mt-0.5 font-serif text-xl leading-snug !text-[#f3f7fb]">
                    A public action is not a public result.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-px bg-[#60a5fa]/20">
                {[
                  [totalReports.toString(), "published reports & briefs", "/reports"],
                  [NEWS_ARCHIVE_LISTED.length.toString(), "reviewed newsroom items", "/news"],
                  [PUBLIC_CORPUS_RECORD_COUNT.toString(), "audited corpus records", "/library"],
                  [SPEND_ROWS.length.toString(), "program-spending lines", "/follow-the-money"],
                ].map(([value, label, to]) => (
                  <Link
                    key={label}
                    to={to}
                    className="bg-[#091326] p-4 transition hover:bg-[#102142]"
                  >
                    <div className="font-serif text-3xl !text-[#f3f7fb]">{value}</div>
                    <div className="mt-1 text-xs leading-snug text-[#b1c3d2]">{label} →</div>
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-[#9fb6cc]">
                Publication inventory counts ({BREAKING_DEVELOPMENTS.length} tracked developments).
                These figures describe verified editorial records, not people housed or program
                effectiveness.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Original Reporting & December 2026 Research Briefs */}
      <section aria-labelledby="home-briefs-heading" className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="small-caps text-xs text-brick">Original reporting &amp; fiscal audits</div>
              <h2 id="home-briefs-heading" className="mt-2 font-serif text-3xl md:text-4xl">
                Latest Evidence &amp; Follow-the-Money Briefs
              </h2>
            </div>
            <Link to="/reports" className="text-sm font-semibold text-brick hover:underline">
              Browse all {totalReports} reports &amp; briefs →
            </Link>
          </div>

          {weeklyFeature ? (
            <article className="mt-6 grid gap-8 border border-border border-t-4 border-t-[var(--brick)] bg-[var(--stone-paper-light)] p-6 md:p-8 lg:grid-cols-[1.5fr_1fr]">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-brick">
                  Featured weekly report · {weeklyFeature.displayDate}
                </div>
                <h3 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
                  <a href={`/reports/${weeklyFeature.slug}`} className="hover:underline">
                    {weeklyFeature.title}
                  </a>
                </h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-foreground/85">
                  {weeklyFeature.summary}
                </p>
                <a
                  href={`/reports/${weeklyFeature.slug}`}
                  className="mt-6 inline-flex min-h-11 items-center border border-primary bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  Read this week&apos;s report →
                </a>
              </div>
              {weeklyFeature.table ? (
                <div className="border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <h4 className="font-serif text-xl">{weeklyFeature.table.caption}</h4>
                  <dl className="mt-3 divide-y divide-border text-sm">
                    {weeklyFeature.table.rows.slice(0, 4).map(([date, event]) => (
                      <div key={event} className="grid grid-cols-[4.5rem_1fr] gap-3 py-2.5">
                        <dt className="font-semibold">{date}</dt>
                        <dd className="text-muted-foreground">{event}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </article>
          ) : null}

          <div
            className={`mt-6 grid gap-6 md:grid-cols-2 ${weeklyFeature ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
          >
            {latestBriefs.map((brief) => {
              const isWeeklySynthesis = brief.series === "Weekly Evidence Brief";
              return (
                <article
                  key={brief.slug}
                  className={`flex flex-col justify-between border border-border p-5 ${
                    isWeeklySynthesis
                      ? "border-t-2 border-t-[var(--brick)] bg-[var(--stone-paper-light)]"
                      : "bg-card"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-brick">
                        No. {brief.number} · {brief.series}
                      </span>
                      {isWeeklySynthesis ? (
                        <span className="bg-[var(--brick-dim)] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[.12em] text-brick">
                          3-County
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 font-serif text-xl leading-snug">
                      <a href={`/reports/${brief.slug}`} className="hover:underline">
                        {brief.title}
                      </a>
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      {brief.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] uppercase text-muted-foreground">
                    <span>{brief.displayDate}</span>
                    <a href={`/reports/${brief.slug}`} className="font-semibold text-brick hover:underline">
                      Read →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2">
            <article className="border border-border p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Flagship Evidence Report · July 2026 · PDF &amp; Online
              </div>
              <h3 className="mt-1.5 font-serif text-2xl">
                <Link to="/reports/2026-pit-demographic-divergence" className="hover:underline">
                  Beyond Visibility: San Francisco’s 2026 PIT Reductions and Longitudinal Retention
                </Link>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Descriptive synthesis examining what one-night street-count reductions establish and
                what remains unproven without longitudinal housing-retention tracking.
              </p>
            </article>
            <article className="border border-border p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Flagship Literature Synthesis · July 2026 · PDF &amp; Online
              </div>
              <h3 className="mt-1.5 font-serif text-2xl">
                <Link
                  to="/reports/california-at-edge-of-the-american-housing-crisis"
                  className="hover:underline"
                >
                  California at the Edge of the American Housing Crisis
                </Link>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                National and California scholarly synthesis connecting housing affordability,
                inflow, public systems, and an audited 127-record primary-source ledger.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Automated Newsroom Intake + Flyers, Newsletters & Kits Showcase */}
      <section className="border-b border-border bg-muted/20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.15fr_.85fr]">
          <div aria-labelledby="home-newsroom-heading">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
              <div>
                <div className="small-caps text-xs text-brick">Automated intake · Editor-reviewed</div>
                <h2 id="home-newsroom-heading" className="mt-2 font-serif text-3xl">
                  The Newsroom
                </h2>
              </div>
              <div className="flex gap-4 text-sm font-semibold">
                <Link to="/newsroom" className="text-brick hover:underline">
                  Newsroom desk →
                </Link>
                <Link to="/news" className="text-brick hover:underline">
                  All {NEWS_ARCHIVE_LISTED.length} items →
                </Link>
              </div>
            </div>

            <ul className="mt-4 divide-y divide-border border-b border-border">
              {recentNews.map((item) => (
                <li key={item.id} className="py-4">
                  <div className="font-mono text-[11px] text-muted-foreground">
                    {item.geography} · {item.updatedAt ? `Updated ${item.updatedAt}` : item.publishedAt} ·{" "}
                    {item.publisher}
                  </div>
                  <h3 className="mt-1 font-serif text-lg leading-snug">
                    <Link to="/news" hash={item.id} className="hover:text-brick hover:underline">
                      {item.title}
                    </Link>
                  </h3>
                </li>
              ))}
            </ul>
          </div>

          <div aria-labelledby="home-distribution-heading" className="space-y-5">
            <div className="border-b-2 border-[var(--stone-ink)] pb-3">
              <div className="small-caps text-xs text-brick">Public distribution &amp; briefings</div>
              <h2 id="home-distribution-heading" className="mt-2 font-serif text-3xl">
                Flyers, Newsletters &amp; Kits
              </h2>
            </div>

            <article className="border border-border bg-card p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-brick">
                  Print-ready PDFs ({PUBLIC_FLYERS_AND_GUIDES.length} editions)
                </span>
                <Link to="/flyers" className="text-xs font-semibold text-brick hover:underline">
                  Open library →
                </Link>
              </div>
              <h3 className="mt-2 font-serif text-2xl">
                <Link to="/flyers" className="hover:underline">
                  Community Flyers &amp; 76-Page Shelter Survival Guide
                </Link>
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Download the Three-County Shelter Survival Guide (95 documented access records, 72
                primary sources), the stampable One-Page Emergency Route Card, and the Oakland 2-1-1
                Shelter Flyer (also linked in the site footer).
              </p>
            </article>

            <article className="border border-border bg-card p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-brick">
                  Monthly synthesis ({NEWSLETTER_DIGEST_ISSUES.filter((i) => i.isFinal).length} final PDFs)
                </span>
                <Link to="/newsletters" className="text-xs font-semibold text-brick hover:underline">
                  Subscribe &amp; archive →
                </Link>
              </div>
              <h3 className="mt-2 font-serif text-2xl">
                <Link to="/newsletters" className="hover:underline">
                  Newsletters &amp; Monthly Evidence Digests
                </Link>
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Read finalized September and October 2026 Monthly Evidence Digests, inspect active
                December intake ledgers, and subscribe via email release list or RSS.
              </p>
            </article>

            <article className="border border-border bg-card p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-brick">
                  {INSTITUTIONAL_KITS.length} curated bundles
                </span>
                <Link to="/kits" className="text-xs font-semibold text-brick hover:underline">
                  All kits →
                </Link>
              </div>
              <h3 className="mt-2 font-serif text-2xl">
                <Link to="/kits" className="hover:underline">
                  Outreach, Civic CPRA/FOIA &amp; Funder Kits
                </Link>
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Ready-to-distribute bundles for frontline outreach teams, public-records
                investigators, and grantmakers reviewing governance policies and budgets.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Seven-Stage Accountability Method & Core Research Desks */}
      <section aria-labelledby="home-method-heading" className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
          <div>
            <div className="small-caps text-xs text-brick">Evidentiary standard</div>
            <h2 id="home-method-heading" className="mt-2 font-serif text-3xl md:text-4xl">
              Seven stages from political motion to durable outcome
            </h2>
          </div>
          <Link to="/methodology" className="text-sm font-semibold text-brick hover:underline">
            Full methodology &amp; evidence tiers →
          </Link>
        </div>

        <ol className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-7">
          {ACCOUNTABILITY_STAGES.map((stage, index) => (
            <li key={stage.label} className="bg-background p-4">
              <div className="font-mono text-[10px] text-brick">0{index + 1}</div>
              <strong className="mt-1 block font-serif text-lg">{stage.label}</strong>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{stage.detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["/follow-the-money", "Follow the Money", "Trace appropriations, contracts, vendor pools, and audit gaps."],
            ["/library", "Evidence Library", "Search 116+ verified primary records, audits, studies, and reports."],
            ["/data", "Data Observatory", "Compare PIT counts, HMIS caveats, housing indicators, and CSV exports."],
            ["/counties", "County Evidence Rooms", "Regional coverage anchored in Alameda, San Francisco, and Contra Costa."],
            ["/citizens-transparency", "Citizens Transparency Institute", "Browser-local CPRA/FOIA request builder, OSINT method, and data self-audit."],
            ["/funding-readiness", "Grant Readiness & Governance", "Masthead, editorial firewall policies, 2026–2027 budget tiers, and work samples."],
          ].map(([to, title, desc]) => (
            <Link
              key={to}
              to={to}
              className="border border-border bg-card p-5 transition hover:border-primary"
            >
              <strong className="block font-serif text-xl">{title} →</strong>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
