import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";
import { NEWSLETTER_DIGEST_ISSUES } from "@/lib/publications-hub";

export const Route = createFileRoute("/newsletters")({
  head: () => ({
    meta: [
      { title: "Newsletters & Monthly Evidence Digests · Bay Evidence" },
      {
        name: "description",
        content:
          "Subscribe to and download Bay Evidence Monthly Evidence Digests and source-linked newsletters tracking Bay Area housing, homelessness, public spending, and court developments.",
      },
    ],
    links: [
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Bay Evidence News",
        href: "/news.xml",
      },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Bay Evidence Changes",
        href: "/changes.xml",
      },
    ],
  }),
  component: NewslettersPage,
});

function NewslettersPage() {
  const finalized = NEWSLETTER_DIGEST_ISSUES.filter((issue) => issue.isFinal);
  const pipeline = NEWSLETTER_DIGEST_ISSUES.filter((issue) => !issue.isFinal);

  return (
    <>
      <PageHeader
        eyebrow="Periodic briefings & syndication"
        title="Newsletters & Monthly Evidence Digests"
        lede="Durable monthly syntheses reconciling what materially changed across Bay Area homelessness policy, appropriations, contracts, litigation, and research—with every claim tied to its primary record."
      />

      <div className="mx-auto max-w-6xl space-y-14 px-6 py-10 md:py-14">
        <section
          aria-labelledby="subscribe-heading"
          className="grid gap-8 border border-border bg-card p-6 md:grid-cols-[1.2fr_.8fr] md:p-8"
        >
          <div>
            <div className="small-caps text-xs text-brick">Direct distribution · Zero ad tracking</div>
            <h2 id="subscribe-heading" className="mt-2 font-serif text-3xl">
              Receive new Monthly Digests & major investigations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Request email notification when finalized Monthly Evidence Digests, major
              Follow-the-Money investigations, or updated community survival guides are published,
              or subscribe immediately via open RSS feeds. Subscriber addresses are never sold or
              shared.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:editor@bayevidence.com?subject=Subscribe%20to%20Bay%20Evidence%20Monthly%20Digest&body=Please%20add%20this%20email%20address%20to%20the%20Bay%20Evidence%20Monthly%20Digest%20and%20investigation%20release%20list."
                className="border border-primary bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                Join email release list →
              </a>
              <a
                href="/news.xml"
                className="border border-border px-4 py-2.5 text-sm font-semibold hover:border-primary"
              >
                Newsroom RSS (/news.xml)
              </a>
              <a
                href="/changes.xml"
                className="border border-border px-4 py-2.5 text-sm font-semibold hover:border-primary"
              >
                Ledger Changes RSS (/changes.xml)
              </a>
            </div>
          </div>

          <div className="border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <div className="font-mono text-[10px] uppercase tracking-[.16em] text-foreground">
              What each finalized issue contains
            </div>
            <ul className="mt-3 space-y-2">
              <li>• Bay Area, California & federal developments separated by legal stage</li>
              <li>• Funding & contract dockets distinguishing authority from expenditure</li>
              <li>• Judicial orders, PIT/HMIS data releases, and peer-reviewed research</li>
              <li>• Contradictions, unresolved questions, and logged corrections</li>
            </ul>
          </div>
        </section>

        <section aria-labelledby="published-digests-heading">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-brick">Verified archive</div>
            <h2 id="published-digests-heading" className="mt-2 font-serif text-3xl md:text-4xl">
              Published Monthly Evidence Digests
            </h2>
          </div>

          <div className="divide-y divide-border border-b border-border">
            {finalized.map((issue) => (
              <article
                key={issue.id}
                className="grid gap-6 py-8 md:grid-cols-[10rem_1fr_13rem] md:items-start"
              >
                <div>
                  <div className="font-serif text-2xl">{issue.periodLabel}</div>
                  <div className="mt-1 inline-block border border-brick px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brick">
                    {issue.statusLabel}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-xs text-muted-foreground">
                    {issue.version} · {issue.publishedOrUpdated}
                  </div>
                  <h3 className="mt-2 font-serif text-3xl leading-tight">{issue.title}</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/85">
                    {issue.summary}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  {issue.webRoute ? (
                    <Link
                      to={issue.webRoute}
                      className="border border-primary bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                    >
                      Read online edition
                    </Link>
                  ) : null}
                  {issue.pdfUrl ? (
                    <a
                      href={issue.pdfUrl}
                      download
                      className="border border-primary px-4 py-2.5 text-center text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Download PDF
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="pipeline-digests-heading">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-brick">Release-control transparency</div>
            <h2 id="pipeline-digests-heading" className="mt-2 font-serif text-3xl md:text-4xl">
              In-progress & held monthly ledgers
            </h2>
          </div>

          <div className="mt-5">
            <MethodCallout title="Why unfinalized monthly issues are disclosed rather than guessed">
              Under Bay Evidence release control, a monthly digest is published as a final issue
              only after month-boundary supersessions, primary-record links, and arithmetic checks
              are reconciled. While an issue is in assembly, all verified individual developments
              and briefs remain immediately accessible in the live newsroom and report archive.
            </MethodCallout>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {pipeline.map((issue) => (
              <article key={issue.id} className="border border-border p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-brick">
                    {issue.statusLabel}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{issue.version}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl">{issue.title}</h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {issue.publishedOrUpdated}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {issue.summary}
                </p>
                {issue.webRoute ? (
                  <Link
                    to={issue.webRoute}
                    className="mt-5 inline-block text-sm font-semibold text-brick hover:underline"
                  >
                    Inspect live records →
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
