import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getMonthlyEvidenceLetter } from "@/lib/monthly-letters";
import { NewsletterSignupCard } from "@/components/newsletter-signup";

export const Route = createFileRoute("/digests/$period")({
  loader: ({ params }) => {
    const letter = getMonthlyEvidenceLetter(params.period);
    if (!letter) throw notFound();
    return { letter };
  },
  head: ({ loaderData }) => {
    const letter = loaderData?.letter;
    if (!letter) return { meta: [{ title: "Monthly Evidence Letter · Bay Evidence" }] };
    return {
      meta: [
        { title: `${letter.title} · Bay Evidence` },
        { name: "description", content: letter.subtitle },
      ],
    };
  },
  component: MonthlyDigestLetterPage,
});

function MonthlyDigestLetterPage() {
  const { letter } = Route.useLoaderData();

  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 pt-6">
        <Link
          to="/newsletters"
          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-brick hover:underline"
        >
          ← Back to all newsletters &amp; digests
        </Link>
      </div>

      <section className="border-b border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <span>Bay Evidence Monthly Letter</span>
            <span>·</span>
            <span>{letter.periodLabel}</span>
            <span>·</span>
            <span className="text-brick">{letter.statusLabel}</span>
          </div>

          <div className="mt-5 grid gap-10 lg:grid-cols-[1fr_18rem] lg:items-end">
            <div>
              <div className="stone-section-kicker">Monthly Evidence Digest Letter</div>
              <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-[1.04] tracking-tight md:text-6xl">
                {letter.title}
              </h1>
              <p className="mt-5 max-w-3xl font-serif text-xl italic leading-relaxed text-muted-foreground">
                {letter.subtitle}
              </p>
            </div>

            <aside className="border-t-2 border-[var(--stone-ink)] pt-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Edited by
              </div>
              <p className="mt-1.5 font-serif text-lg">Eric-Michael Wilson, II</p>
              <p className="text-xs text-muted-foreground">
                West Oakland, CA · Updated {letter.updatedDate}
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="mt-4 w-full border border-primary px-3 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Print / Save Letter as PDF
              </button>
            </aside>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
            {letter.counts.map((c) => (
              <div key={c.label} className="bg-background p-4">
                <div className="font-serif text-3xl text-brick">{c.value}</div>
                <div className="mt-1 text-xs leading-snug text-muted-foreground">
                  {c.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-6 py-10 md:py-14">
        {/* Section I: Editor's Synthesis */}
        <section aria-labelledby="digest-synthesis-heading" className="max-w-3xl">
          <div className="stone-section-kicker">I. Monthly Synthesis</div>
          <h2 id="digest-synthesis-heading" className="mt-2 font-serif text-3xl">
            What materially moved across the three counties
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground/85">
            {letter.editorSynthesis}
          </p>
        </section>

        {/* Section II: Major Investigations & Weekly Syntheses */}
        {letter.majorInvestigations.length > 0 ? (
          <section aria-labelledby="digest-investigations-heading">
            <div className="border-b-2 border-[var(--stone-ink)] pb-3">
              <div className="stone-section-kicker">
                II. Major Investigations &amp; Weekly Syntheses
              </div>
              <h2
                id="digest-investigations-heading"
                className="mt-2 font-serif text-3xl"
              >
                Original briefs published in {letter.periodLabel} (
                {letter.majorInvestigations.length})
              </h2>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {letter.majorInvestigations.map((inv) => (
                <article
                  key={inv.slug}
                  className="flex flex-col justify-between border border-border bg-card p-5"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-brick">
                      No. {inv.number} · {inv.series} · {inv.geography}
                    </div>
                    <h3 className="mt-2 font-serif text-xl leading-snug">
                      <a href={`/reports/${inv.slug}`} className="hover:underline">
                        {inv.title}
                      </a>
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                      {inv.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] uppercase text-muted-foreground">
                    <span>{inv.publishedDate}</span>
                    <a
                      href={`/reports/${inv.slug}`}
                      className="font-semibold text-brick hover:underline"
                    >
                      Read brief →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {/* Section III: Three-County Ledger Developments */}
        <section aria-labelledby="digest-developments-heading">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="stone-section-kicker">III. Three-County Ledger</div>
            <h2
              id="digest-developments-heading"
              className="mt-2 font-serif text-3xl"
            >
              Verified developments &amp; evidentiary boundaries
            </h2>
          </div>

          <div className="divide-y divide-border border-b border-border">
            {letter.developments.map((dev) => (
              <article key={dev.id} className="py-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                  <span className="border border-brick px-2 py-0.5 text-brick">
                    {dev.status}
                  </span>
                  <span className="text-muted-foreground">{dev.geography}</span>
                  <span className="text-muted-foreground">· {dev.date}</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl leading-snug">
                  <a
                    href={dev.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brick hover:underline"
                  >
                    {dev.title} ↗
                  </a>
                </h3>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-foreground/85">
                  <strong>What changed:</strong> {dev.whatChanged}
                </p>
                <p className="mt-1.5 max-w-4xl border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                  <strong>Evidentiary boundary:</strong> {dev.boundary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Section IV: Funding & Contract Dockets */}
        {letter.fundingItems.length > 0 ? (
          <section aria-labelledby="digest-funding-heading">
            <div className="border-b-2 border-[var(--stone-ink)] pb-3">
              <div className="stone-section-kicker">IV. Follow the Money</div>
              <h2 id="digest-funding-heading" className="mt-2 font-serif text-3xl">
                Appropriations &amp; contract dockets (authority vs. spending)
              </h2>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-[var(--stone-ink)]">
                    <th className="px-3 py-2 text-left font-mono text-[10px] uppercase tracking-wider">
                      Action / Program
                    </th>
                    <th className="px-3 py-2 text-left font-mono text-[10px] uppercase tracking-wider">
                      Geography
                    </th>
                    <th className="px-3 py-2 text-left font-mono text-[10px] uppercase tracking-wider">
                      Stage
                    </th>
                    <th className="px-3 py-2 text-left font-mono text-[10px] uppercase tracking-wider">
                      Evidentiary Boundary
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {letter.fundingItems.map((item) => (
                    <tr key={item.id} className="border-b border-border">
                      <td className="px-3 py-2.5 font-semibold">
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-brick hover:underline"
                        >
                          {item.title} ↗
                        </a>
                      </td>
                      <td className="px-3 py-2.5 text-xs text-muted-foreground">
                        {item.geography}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[10px] uppercase text-brick">
                        {item.stage}
                      </td>
                      <td className="px-3 py-2.5 text-xs text-muted-foreground">
                        {item.boundary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {/* Section V: Unresolved Questions */}
        <section
          aria-labelledby="digest-questions-heading"
          className="border border-border bg-[var(--stone-paper-light)] p-6"
        >
          <div className="stone-section-kicker">
            V. Open Questions &amp; Missing Proof
          </div>
          <h2 id="digest-questions-heading" className="mt-2 font-serif text-2xl">
            Records still awaiting agency publication or verification
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
            {letter.unresolvedQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>

        <NewsletterSignupCard sourcePath={`/digests/${letter.period}`} />
      </div>
    </main>
  );
}
