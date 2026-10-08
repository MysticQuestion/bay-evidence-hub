import { createFileRoute, Link } from "@tanstack/react-router";
import { PUBLIC_CORPUS_RECORDS, PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { EDITORIAL_DESKS, EDITORIAL_REVIEW_QUEUE, OPEN_MEDIA } from "@/lib/editorial-desks";
import { HomeResearchCarousel } from "@/components/home-research-carousel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay Evidence · Bay Area Accountability Newsroom" },
      { name: "description", content: "Evidence, public money, housing, land, government performance, institutional power, environment, infrastructure, records, and accountability reporting across the nine-county San Francisco Bay Area." },
      { property: "og:title", content: "Bay Evidence" },
      { property: "og:description", content: "Documents, decisions, dollars, places, and public results across the Bay Area." },
    ],
  }),
  component: HomePage,
});

const DIRECT_PATHS = [
  ["Questions", "/questions", "Research pathways organized around consequential public questions."],
  ["Evidence library", "/library", "Research, records, journalism, audits, and official data."],
  ["Data explorer", "/data/explorer", "Indicators, comparisons, downloads, and county evidence."],
  ["Primary documents", "/documents", "Audits, contracts, reports, decisions, and methodology files."],
  ["Chronology", "/timeline", "Events, policy changes, releases, and institutional decisions in sequence."],
  ["Reports", "/reports", "Long-form research, evidence briefs, and fiscal-accountability publications."],
  ["Organizations", "/organizations", "Agencies, providers, contractors, committees, and institutional roles."],
  ["Public spending", "/spending", "Tracked allocations, programs, source records, and missing outcomes."],
  ["Get help", "/get-help", "Housing, legal, benefits, food, health, safety, and records-access resources."],
] as const;

function HomePage() {
  const latest = PUBLIC_CORPUS_RECORDS
    .filter((record) => record.year === 2026)
    .sort((a, b) => b.legacyId - a.legacyId)
    .slice(0, 5);

  const hero = OPEN_MEDIA[0];

  return (
    <main>
      <section className="mx-auto max-w-7xl px-6 pt-8 md:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2">
          <div className="stone-category-label">Bay Area accountability newsroom</div>
          <div className="stone-dateline">Nine counties · Reviewed 15 Aug 2026</div>
        </div>

        <div className="grid gap-8 border-b-2 border-[var(--stone-ink)] py-8 lg:grid-cols-[1.35fr_.65fr] lg:py-12">
          <article>
            <h1 className="max-w-5xl font-serif text-5xl leading-[0.96] md:text-7xl">Documents, decisions, dollars, places, and public results.</h1>
            <p className="mt-7 max-w-4xl font-serif text-xl leading-relaxed text-muted-foreground">
              Bay Evidence investigates housing, displacement, public money, land, government performance, institutional power, environment, infrastructure, and surveillance across the San Francisco Bay Area.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/desks" className="border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Explore editorial desks</Link>
              <Link to="/library" className="border border-primary px-5 py-3 text-sm font-semibold text-primary">Search {PUBLIC_CORPUS_RECORD_COUNT} sources</Link>
              <Link to="/editorial-review" className="border border-primary px-5 py-3 text-sm font-semibold text-primary">Current reporting</Link>
            </div>
          </article>

          <figure>
            <a href={hero.sourceUrl} target="_blank" rel="noopener noreferrer" className="block overflow-hidden bg-muted">
              <img src={hero.imageUrl} alt={hero.alt} fetchPriority="high" className="aspect-[4/3] h-full w-full object-cover grayscale-[10%]" />
            </a>
            <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {hero.title}. {hero.creator}. <a href={hero.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">{hero.license}</a>.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <div className="stone-metric-strip">
          <Metric label="Verified source links" value={String(PUBLIC_CORPUS_RECORD_COUNT)} note="records, research, data, and reporting" />
          <Metric label="Editorial desks" value={String(EDITORIAL_DESKS.length)} note="permanent accountability coverage" />
          <Metric label="Active reviews" value={String(EDITORIAL_REVIEW_QUEUE.length)} note="current reporting questions" />
          <Metric label="Counties" value={String(COUNTY_ROOMS.length)} note="regional evidence rooms" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><div className="stone-section-kicker">Coverage</div><h2 className="mt-3 font-serif text-4xl md:text-5xl">Editorial desks</h2></div>
          <Link to="/desks" className="text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Desk directory →</Link>
        </div>
        <div className="mt-7 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {EDITORIAL_DESKS.map((desk, index) => (
            <Link key={desk.slug} to="/desks/$slug" params={{ slug: desk.slug }} className="group flex min-h-[24rem] flex-col bg-background p-6 hover:bg-[var(--stone-olive-soft)]">
              <div className="font-mono text-xs text-muted-foreground">Desk {String(index + 1).padStart(2, "0")}</div>
              <h3 className="mt-7 font-serif text-3xl leading-[1.04]">{desk.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{desk.scope}</p>
              <div className="mt-auto border-t border-border pt-4 text-sm font-semibold text-[var(--stone-olive-dark)] group-hover:underline">Open desk →</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><div className="stone-section-kicker">Editorial review</div><h2 className="mt-3 font-serif text-4xl md:text-5xl">Reporting now</h2></div>
            <Link to="/editorial-review" className="text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Full review queue →</Link>
          </div>
          <div className="mt-7 divide-y divide-border border-y border-border">
            {EDITORIAL_REVIEW_QUEUE.slice(0, 4).map((review) => {
              const desk = EDITORIAL_DESKS.find((item) => item.slug === review.desk)!;
              return (
                <Link key={review.id} to="/editorial-review" hash={review.id} className="group grid gap-3 py-6 md:grid-cols-[10rem_1fr_8rem] md:items-start">
                  <div className="font-mono text-xs text-muted-foreground">{desk.shortName}<br />{review.status}</div>
                  <div><h3 className="font-serif text-2xl leading-tight group-hover:text-[var(--stone-olive-dark)] group-hover:underline">{review.title}</h3><p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{review.question}</p></div>
                  <div className="font-mono text-xs text-muted-foreground md:text-right">{review.urgency} priority</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <HomeResearchCarousel />

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="stone-section-kicker">Direct access</div>
        <h2 className="mt-3 font-serif text-4xl md:text-5xl">Research and public service</h2>
        <div className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {DIRECT_PATHS.map(([name, to, description]) => (
            <Link key={name} to={to} className="group bg-background p-6 hover:bg-[var(--stone-olive-soft)]">
              <h3 className="font-serif text-2xl group-hover:underline">{name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              <div className="mt-5 text-sm font-semibold text-[var(--stone-olive-dark)]">Open →</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><div className="stone-section-kicker">2026 intake</div><h2 className="mt-3 font-serif text-4xl md:text-5xl">Recently added evidence</h2></div>
            <Link to="/latest-intake" className="text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">All recent additions →</Link>
          </div>
          <div className="mt-7 divide-y divide-border border-y border-border">
            {latest.map((record) => (
              <article key={record.legacyId} className="grid gap-3 py-5 md:grid-cols-[1fr_14rem_9rem]">
                <a href={record.url} target="_blank" rel="noopener noreferrer" className="font-serif text-xl leading-snug hover:text-[var(--stone-olive-dark)] hover:underline">{record.title} ↗</a>
                <div className="text-sm text-muted-foreground">{record.publisher}</div>
                <div className="font-mono text-xs text-muted-foreground md:text-right">{record.jurisdiction}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="grid gap-8 border-y-2 border-[var(--stone-ink)] py-10 md:grid-cols-[1fr_auto] md:items-center">
          <div><div className="stone-category-label">Public record</div><h2 className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">Have a document, correction, lead, or unanswered question?</h2></div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contribute" className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Contribute information</Link>
            <Link to="/corrections" className="border border-primary px-4 py-2 text-sm font-semibold text-primary">Request a correction</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value, note }: { label: string; value: string; note: string }) {
  return <div><div className="small-caps text-xs">{label}</div><div className="metric-figure mt-1 text-4xl">{value}</div><div className="mt-1 text-xs text-muted-foreground">{note}</div></div>;
}
