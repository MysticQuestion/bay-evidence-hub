import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";
import { NEWS_ARCHIVE_LISTED, AUTOMATED_NEWS_ITEMS } from "@/lib/news-archive";
import { ALL_ONLINE_REPORTS } from "@/lib/reports/weekly-syntheses";
import { BREAKING_DEVELOPMENTS } from "@/lib/breaking-developments";
import { PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";
import { PUBLIC_FLYERS_AND_GUIDES, NEWSLETTER_DIGEST_ISSUES } from "@/lib/publications-hub";
import { NewsletterSignupCard } from "@/components/newsletter-signup";

export const Route = createFileRoute("/newsroom")({
  head: () => ({
    meta: [
      { title: "Newsroom · Bay Evidence" },
      {
        name: "description",
        content:
          "The Bay Evidence newsroom desk: original evidence and follow-the-money briefs, automated editor-reviewed news intake, monthly digests, printable community flyers, and distribution kits.",
      },
    ],
    links: [
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Bay Evidence News",
        href: "/news.xml",
      },
    ],
  }),
  component: NewsroomPage,
});

function NewsroomPage() {
  const latestNews = [...NEWS_ARCHIVE_LISTED]
    .sort((a, b) => (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt))
    .slice(0, 10);

  const latestBriefs = [...ALL_ONLINE_REPORTS].reverse().slice(0, 6);
  const totalReportsCount = ALL_ONLINE_REPORTS.length + 2;

  return (
    <>
      <PageHeader
        eyebrow="Live editorial desk · Alameda, San Francisco & Contra Costa"
        title="The Bay Evidence Newsroom"
        lede="Continuous primary-record reporting, automated public-source intake reviewed by a human editor, monthly syntheses, and print-ready community resource kits."
      />

      <div className="mx-auto max-w-7xl space-y-14 px-6 py-10 md:py-14">
        <section
          aria-label="Newsroom inventory"
          className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5"
        >
          {[
            [totalReportsCount.toString(), "Original reports & briefs", "/reports"],
            [NEWS_ARCHIVE_LISTED.length.toString(), "Reviewed newsroom items", "/news"],
            [PUBLIC_CORPUS_RECORD_COUNT.toString(), "Verified corpus sources", "/library"],
            [BREAKING_DEVELOPMENTS.length.toString(), "Tracked developments", "/developments"],
            [PUBLIC_FLYERS_AND_GUIDES.length.toString(), "Printable flyers & field guides", "/flyers"],
          ].map(([count, label, href]) => (
            <Link
              key={label}
              to={href}
              className="bg-background p-5 transition hover:bg-muted/30"
            >
              <div className="font-serif text-4xl">{count}</div>
              <div className="mt-1 text-xs font-medium text-muted-foreground">{label} →</div>
            </Link>
          ))}
        </section>

        <section aria-labelledby="distribution-channels-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="small-caps text-xs text-brick">Publications & distribution</div>
              <h2 id="distribution-channels-heading" className="mt-2 font-serif text-3xl md:text-4xl">
                Newsletters, flyers, and public kits
              </h2>
            </div>
            <div className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-wider">
              <a href="/news.xml" className="text-brick hover:underline">
                News RSS ↗
              </a>
              <a href="/changes.xml" className="text-brick hover:underline">
                Changes RSS ↗
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <article className="flex flex-col justify-between border border-border bg-card p-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
                  Print & frontline utility
                </div>
                <h3 className="mt-2 font-serif text-2xl">Flyers & Survival Guides</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Zero-gate printable PDFs including the Oakland 2-1-1 Shelter Flyer, the stampable
                  One-Page Emergency Route Card, and the 76-page Three-County Survival Guide.
                </p>
              </div>
              <Link
                to="/flyers"
                className="mt-6 inline-flex items-center font-semibold text-brick hover:underline"
              >
                Open flyers & guides ({PUBLIC_FLYERS_AND_GUIDES.length}) →
              </Link>
            </article>

            <article className="flex flex-col justify-between border border-border bg-card p-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
                  Periodic synthesis
                </div>
                <h3 className="mt-2 font-serif text-2xl">Newsletters & Monthly Digests</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Source-linked monthly briefings reconciling Bay Area policy enactments, contract
                  dockets, court orders, PIT/HMIS releases, and logged corrections.
                </p>
              </div>
              <Link
                to="/newsletters"
                className="mt-6 inline-flex items-center font-semibold text-brick hover:underline"
              >
                Browse digest issues ({NEWSLETTER_DIGEST_ISSUES.filter((i) => i.isFinal).length} final) →
              </Link>
            </article>

            <article className="flex flex-col justify-between border border-border bg-card p-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
                  Ready-to-use bundles
                </div>
                <h3 className="mt-2 font-serif text-2xl">Outreach, Civic & Funder Kits</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Bundled distribution packets for community outreach teams, CPRA/FOIA records
                  requesters, and institutional grantmakers reviewing governance and work samples.
                </p>
              </div>
              <Link
                to="/kits"
                className="mt-6 inline-flex items-center font-semibold text-brick hover:underline"
              >
                Explore all kits →
              </Link>
            </article>
          </div>
        </section>

        <section aria-labelledby="latest-briefs-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="small-caps text-xs text-brick">Original reporting</div>
              <h2 id="latest-briefs-heading" className="mt-2 font-serif text-3xl md:text-4xl">
                Recent Evidence & Follow-the-Money Briefs
              </h2>
            </div>
            <Link to="/reports" className="text-sm font-semibold text-brick hover:underline">
              View all {totalReportsCount} reports →
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestBriefs.map((brief) => (
              <article
                key={brief.slug}
                className="flex flex-col justify-between border border-border p-6"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    No. {brief.number} · {brief.series} · {brief.displayDate}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl leading-snug">
                    <a href={`/reports/${brief.slug}`} className="hover:underline">
                      {brief.title}
                    </a>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {brief.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs">
                  <span className="font-mono uppercase text-muted-foreground">
                    {brief.geography}
                  </span>
                  <a
                    href={`/reports/${brief.slug}`}
                    className="font-semibold text-brick hover:underline"
                  >
                    Read brief →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="automated-intake-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="small-caps text-xs text-brick">
                Daily three-county monitor · Weekly unified synthesis
              </div>
              <h2 id="automated-intake-heading" className="mt-2 font-serif text-3xl md:text-4xl">
                Latest newsroom intake ({AUTOMATED_NEWS_ITEMS.length} live daily alerts)
              </h2>
            </div>
            <Link to="/news" className="text-sm font-semibold text-brick hover:underline">
              Filter full {NEWS_ARCHIVE_LISTED.length}-item news archive →
            </Link>
          </div>

          <div className="mt-6">
            <MethodCallout title="Daily three-county intake &amp; end-of-week synthesis workflow">
              Automated daily monitors scan local journalism RSS feeds, Google News keyword alerts,
              and public dockets for homelessness, houselessness, shelters, interim and supportive
              housing, encampments, and fiscal governance across Contra Costa, Alameda, and San
              Francisco counties. Verified-nexus items publish directly to the newsroom with
              explicit automated-intake attribution, and are synthesized at the end of each week
              into a uniform{" "}
              <Link to="/reports" className="underline">
                Weekly Evidence Brief
              </Link>{" "}
              featured under Original Reporting &amp; Fiscal Audits.
            </MethodCallout>
          </div>

          <ul className="mt-6 divide-y divide-border border-y border-border">
            {latestNews.map((item) => (
              <li key={item.id} className="py-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <time dateTime={item.updatedAt ?? item.publishedAt} className="font-mono">
                    {item.updatedAt ? `Updated ${item.updatedAt}` : item.publishedAt}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{item.publisher}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.geography}</span>
                </div>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-serif text-xl leading-snug hover:text-brick hover:underline"
                >
                  {item.title} <span aria-hidden="true" className="text-muted-foreground">↗</span>
                </a>
                {item.editorNote ? (
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Editor note: {item.editorNote}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <NewsletterSignupCard sourcePath="/newsroom" />
      </div>
    </>
  );
}
