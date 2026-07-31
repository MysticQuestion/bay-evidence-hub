import { createFileRoute, Link } from "@tanstack/react-router";
import { EditorialImage } from "@/components/editorial-image";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay Evidence" },
      {
        name: "description",
        content:
          "Research, public data, records, and accountability reporting on housing, homelessness, displacement, and public systems across the San Francisco Bay Area.",
      },
    ],
  }),
  component: HomePage,
});

const SECTIONS = [
  ["Research", "/reports", "Reports, evidence briefs, investigations, and research review."],
  ["Evidence", "/library", "Sources, primary documents, collections, and public records."],
  ["Data", "/data", "Counts, indicators, downloads, methods, and data quality."],
  ["Places", "/counties", "Nine county rooms and regional comparisons."],
  [
    "Money",
    "/follow-the-money",
    "Appropriations, contracts, capacity, outcomes, and chain breaks.",
  ],
  ["Get Help", "/get-help", "Verified service pathways, eligibility, and access details."],
] as const;

function HomePage() {
  const latest = PUBLIC_CORPUS_RECORDS.filter((record) => record.year === 2026)
    .sort((a, b) => b.legacyId - a.legacyId)
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="border-b-2 border-[var(--stone-ink)] py-10 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <article>
            <div className="stone-section-kicker">Published July 2026 · Evidence Brief</div>
            <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[.98] md:text-7xl">
              Beyond Visibility
            </h1>
            <p className="mt-5 max-w-3xl font-serif text-xl leading-relaxed text-muted-foreground md:text-2xl">
              Reconciling San Francisco&apos;s 2026 Point-in-Time reductions with longitudinal
              housing retention.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed">
              The brief distinguishes a lower street count from durable housing outcomes and names
              the records needed to test retention, returns to homelessness, shelter expansion, and
              method changes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/reports/2026-pit-demographic-divergence"
                className="inline-flex min-h-11 items-center border border-primary bg-primary px-4 text-sm font-semibold text-primary-foreground"
              >
                Read Beyond Visibility
              </Link>
              <a
                href="/reports/beyond-visibility-july-2026.pdf"
                download
                className="inline-flex min-h-11 items-center border border-primary px-4 text-sm font-semibold text-primary"
              >
                Download Beyond Visibility PDF
              </a>
            </div>
          </article>
          <EditorialImage image={EDITORIAL_IMAGES.records} ratio="landscape" eager />
        </div>
      </section>

      <section aria-labelledby="latest-title" className="grid gap-10 py-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <div className="stone-section-kicker">Research intake</div>
          <h2 id="latest-title" className="mt-3 font-serif text-4xl">
            Latest verified
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Recently reviewed sources from the historical corpus. Publication year and jurisdiction
            remain visible.
          </p>
          <Link
            to="/library"
            className="mt-5 inline-block font-semibold text-[var(--stone-olive-dark)] underline underline-offset-4"
          >
            Search the evidence library
          </Link>
        </div>
        <div className="divide-y divide-border border-y-2 border-[var(--stone-ink)]">
          {latest.map((record) => (
            <article key={record.legacyId} className="grid gap-2 py-5 md:grid-cols-[1fr_12rem]">
              <div>
                <a
                  href={record.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xl leading-snug hover:text-[var(--stone-olive-dark)] hover:underline"
                >
                  {record.title}
                </a>
                <div className="mt-2 text-sm text-muted-foreground">{record.publisher}</div>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:text-right">
                {record.year}
                <br />
                {record.jurisdiction}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="sections-title" className="border-t border-border py-12">
        <div className="stone-section-kicker">Find evidence by task</div>
        <h2 id="sections-title" className="mt-3 font-serif text-4xl">
          Six sections
        </h2>
        <div className="mt-7 grid border-y-2 border-[var(--stone-ink)] md:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map(([name, to, description]) => (
            <article key={name} className="border-b border-border p-5 md:border-r">
              <Link to={to} className="font-serif text-2xl hover:underline">
                {name}
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
