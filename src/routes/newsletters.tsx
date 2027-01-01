import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";
import { NEWSLETTER_DIGEST_ISSUES } from "@/lib/publications-hub";
import { MONTHLY_EVIDENCE_LETTERS } from "@/lib/monthly-letters";
import { MONTHLY_NEWSLETTERS, newsletterDownloadName } from "@/lib/monthly-newsletters";
import { NewsletterSignupCard } from "@/components/newsletter-signup";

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
        <NewsletterSignupCard sourcePath="/newsletters" />

        {MONTHLY_NEWSLETTERS.length > 0 ? (
          <section aria-labelledby="monthly-newsletter-heading">
            <div className="border-b-2 border-[var(--stone-ink)] pb-3">
              <div className="small-caps text-xs text-brick">
                Free PDF · Made to print and share
              </div>
              <h2 id="monthly-newsletter-heading" className="mt-2 font-serif text-3xl md:text-4xl">
                Monthly Newsletter
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                News briefs, short memos, upcoming dates and deadlines, and a three-county help
                directory at the back. Cover photograph by Stu Berman / @stuinsf. Used with
                permission.
              </p>
            </div>

            <div className="divide-y divide-border border-b border-border">
              {MONTHLY_NEWSLETTERS.map((issue) => (
                <article
                  key={issue.period}
                  className="grid gap-6 py-8 md:grid-cols-[10rem_1fr_13rem] md:items-start"
                >
                  <img
                    src={issue.coverUrl}
                    alt={`Cover of the ${issue.periodLabel} newsletter`}
                    width={160}
                    height={207}
                    loading="lazy"
                    className="w-32 border border-border md:w-40"
                  />
                  <div>
                    <div className="font-mono text-xs text-muted-foreground">
                      {issue.periodLabel} · Issue {issue.issueNumber} · News through{" "}
                      {issue.reviewedThrough}
                    </div>
                    <h3 className="mt-2 font-serif text-3xl leading-tight">{issue.headline}</h3>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/85">
                      {issue.summary}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <a
                      href={issue.pdfUrl}
                      download={newsletterDownloadName(issue)}
                      type="application/pdf"
                      className="border border-primary bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                    >
                      Download PDF
                    </a>
                    <span className="text-center font-mono text-xs text-muted-foreground">
                      {issue.pages} pages · {issue.sizeKb} KB
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {MONTHLY_EVIDENCE_LETTERS.length > 0 ? (
          <section aria-labelledby="automated-letters-heading">
            <div className="border-b-2 border-[var(--stone-ink)] pb-3">
              <div className="small-caps text-xs text-brick">
                Automated monthly synthesis · Web, Print &amp; Email editions
              </div>
              <h2 id="automated-letters-heading" className="mt-2 font-serif text-3xl md:text-4xl">
                Monthly Evidence Digest Letters
              </h2>
            </div>

            <div className="divide-y divide-border border-b border-border">
              {MONTHLY_EVIDENCE_LETTERS.map((letter) => (
                <article
                  key={letter.period}
                  className="grid gap-6 py-8 md:grid-cols-[11rem_1fr_13rem] md:items-start"
                >
                  <div>
                    <div className="font-serif text-2xl">{letter.periodLabel}</div>
                    <div className="mt-1 inline-block border border-brick px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brick">
                      {letter.statusLabel}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs text-muted-foreground">
                      Updated {letter.updatedDate} · Alameda, Contra Costa &amp; San Francisco
                    </div>
                    <h3 className="mt-2 font-serif text-3xl leading-tight">
                      <a href={`/digests/${letter.period}`} className="hover:underline">
                        {letter.title}
                      </a>
                    </h3>
                    <p className="mt-2 font-serif text-base italic text-muted-foreground">
                      {letter.subtitle}
                    </p>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/85">
                      {letter.editorSynthesis}
                    </p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <a
                      href={`/digests/${letter.period}`}
                      className="border border-primary bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                    >
                      Read Monthly Letter →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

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
