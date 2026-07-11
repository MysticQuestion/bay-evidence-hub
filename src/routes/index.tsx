import { createFileRoute, Link } from "@tanstack/react-router";
import { PUBLIC_CORPUS_RECORDS, PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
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
      { property: "og:title", content: "Bay Evidence" },
      {
        property: "og:description",
        content:
          "Housing · Homelessness · Displacement · Public Systems across the nine-county San Francisco Bay Area.",
      },
    ],
  }),
  component: HomePage,
});

const CORE_PRODUCTS = [
  [
    "Evidence Library",
    "/library",
    "Research, public records, journalism, audits, and official data in one searchable collection.",
  ],
  [
    "Research Review",
    "/corpus",
    "A critical review of the strongest Bay Area and California homelessness research published since 2016.",
  ],
  [
    "Data",
    "/data",
    "Counts, indicators, comparisons, downloads, and county-level data for understanding change over time.",
  ],
  [
    "Places",
    "/counties",
    "County-by-county evidence on homelessness, housing pressure, public systems, and local change.",
  ],
  [
    "Follow the Money",
    "/follow-the-money",
    "Track public spending from appropriation and contracts to capacity, outcomes, and long-term results.",
  ],
  [
    "Primary Documents",
    "/documents",
    "Audits, count reports, court decisions, methodology documents, and government records.",
  ],
  [
    "Updates",
    "/changes",
    "Important changes in law, funding, data, oversight, policy, and institutional performance.",
  ],
] as const;

const DESK_LINKS = [
  ["Research Reports", "/reports", "Long-form CTI research and analysis."],
  ["Recent Research", "/evidence-brief", "New scholarship and policy analysis."],
  ["Systems Review", "/systems-review", "Institutions, contracts, spending, and performance."],
  ["Current Evidence", "/week-in-evidence", "The newest verified reports and records."],
] as const;

const HOME_IMAGES = {
  landscape: {
    src: "https://images.unsplash.com/photo-1534050359320-02900022671e?auto=format&fit=crop&w=1400&q=85",
    alt: "Golden Gate Bridge rising above the Bay Area landscape",
    caption:
      "The Bay Area operates as one housing and labor market across many separate local governments and service systems.",
  },
  bay: {
    src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1000&q=85",
    alt: "Golden Gate Bridge above San Francisco Bay",
  },
} as const;

function HomePage() {
  const latest = PUBLIC_CORPUS_RECORDS.filter((record) => record.year === 2026)
    .sort((a, b) => b.legacyId - a.legacyId)
    .slice(0, 6);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pt-8 md:pt-12">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2">
          <div className="stone-category-label">Bay Area Housing & Homelessness</div>
          <div className="stone-dateline">Nine counties · 2016–present</div>
        </div>

        <div className="stone-editorial-grid">
          <article className="stone-feature-lead">
            <div>
              <div className="stone-section-kicker">Regional focus</div>
              <h1 className="stone-headline mt-5">
                What is driving homelessness across the Bay Area—and what is changing?
              </h1>
              <p className="stone-subhead mt-6 max-w-3xl">
                Research, public data, audits, official records, and accountability reporting on
                housing instability, homelessness, displacement, and the public systems responding
                to them.
              </p>
            </div>

            <figure className="mt-8 border-t border-border pt-4">
              <img
                src={EDITORIAL_IMAGES.region.src}
                alt={EDITORIAL_IMAGES.region.alt}
                className="aspect-[16/7] w-full object-cover grayscale-[12%] contrast-[0.96] saturate-[0.86]"
                style={{ objectPosition: EDITORIAL_IMAGES.region.position ?? "center" }}
                fetchPriority="high"
              />
              <figcaption className="mt-2 font-serif text-xs italic leading-relaxed text-muted-foreground">
                {EDITORIAL_IMAGES.region.caption}
              </figcaption>
            </figure>

            <div className="mt-8">
              <p className="stone-deck">
                Start with the question: why people lose housing, how homelessness changes by place
                and time, where public money goes, which programs produce durable results, and what
                the public record still cannot answer.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/questions"
                  className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  Explore key questions
                </Link>
                <Link
                  to="/library"
                  className="border border-primary px-4 py-2 text-sm font-semibold text-primary"
                >
                  Search the evidence library
                </Link>
              </div>
            </div>
          </article>

          <aside className="stone-side-column">
            <div className="stone-category-label">New in 2026</div>
            <div className="mt-3">
              {latest.slice(0, 3).map((record) => (
                <article key={record.legacyId} className="stone-mini-story">
                  <div className="stone-dateline">
                    {record.year} · {record.jurisdiction}
                  </div>
                  <a
                    href={record.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block font-serif text-lg leading-snug hover:text-[var(--stone-olive-dark)] hover:underline"
                  >
                    {record.title} ↗
                  </a>
                  <div className="mt-2 text-xs text-muted-foreground">{record.publisher}</div>
                </article>
              ))}
            </div>
            <Link
              to="/timeline"
              className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline"
            >
              See the chronology →
            </Link>
          </aside>

          <aside>
            <div className="stone-category-label">Read & Explore</div>
            <div className="mt-3 divide-y divide-border border-t border-border">
              {DESK_LINKS.map(([name, to, description]) => (
                <article key={name} className="py-4">
                  <Link
                    to={to}
                    className="font-serif text-lg leading-snug hover:text-[var(--stone-olive-dark)] hover:underline"
                  >
                    {name}
                  </Link>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="featured-report-title" className="mx-auto max-w-7xl px-6 pt-8">
        <article className="border-y-2 border-[var(--stone-ink)] bg-[var(--stone-olive-soft)] px-6 py-7 md:grid md:grid-cols-[1fr_auto] md:items-end md:gap-10 md:px-8 md:py-9">
          <div>
            <div className="stone-section-kicker">New research report · July 2026</div>
            <h2
              id="featured-report-title"
              className="mt-4 max-w-4xl font-serif text-3xl leading-tight md:text-5xl"
            >
              California at the Edge of the American Housing Crisis
            </h2>
            <p className="mt-4 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground">
              A literature review of poverty, housing insecurity, and homelessness in the United
              States, with California as a national stress test.
            </p>
            <p className="stone-dateline mt-4">
              Citizens Transparency Institute of the California San Francisco Bay Area
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 md:mt-0 md:items-stretch">
            <Link
              to="/reports/california-at-edge-of-the-american-housing-crisis"
              className="inline-flex justify-center border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Read the report
            </Link>
            <a
              href="/reports/california-poverty-homelessness-literature-review-2026.pdf"
              download
              className="inline-flex justify-center border border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Download PDF
            </a>
          </div>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <div className="stone-metric-strip">
          <Metric
            label="Verified source links"
            value={String(PUBLIC_CORPUS_RECORD_COUNT)}
            note="research, records, data, and reporting"
          />
          <Metric
            label="Counties"
            value={String(COUNTY_ROOMS.length)}
            note="San Francisco Bay Area"
          />
          <Metric label="Period covered" value="2016–26" note="historical and current evidence" />
          <Metric label="CTI reports" value="01" note="long-form research series" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="stone-section-kicker">Questions that matter</div>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Begin with the question.</h2>
          </div>
          <p className="max-w-md font-serif text-base italic leading-relaxed text-muted-foreground">
            Follow evidence across agencies, counties, years, and institutions without having to
            begin with a government acronym or program name.
          </p>
        </div>

        <div className="stone-question-grid">
          {QUESTION_PATHWAYS.map((item, index) => (
            <article key={item.slug} className="stone-question-card">
              <div className="stone-dateline">Question {String(index + 1).padStart(2, "0")}</div>
              <h3 className="mt-4 max-w-xl font-serif text-3xl leading-[1.06]">{item.question}</h3>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                {item.path.slice(0, 6).join(" → ")}
              </p>
              <Link
                to="/questions"
                className="mt-6 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline"
              >
                Explore the question →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="stone-section-kicker">Explore Bay Evidence</div>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl md:text-5xl">
              Research, data, records, and accountability.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Move from regional patterns to county evidence, public spending, primary documents,
              and changes in policy or law.
            </p>
          </div>

          <div className="stone-department-grid mt-8">
            {CORE_PRODUCTS.map(([name, to, description], index) => (
              <article key={name} className="stone-department">
                <div className="stone-number">{String(index + 1).padStart(2, "0")}</div>
                <h3 className="mt-4 font-serif text-2xl leading-tight">{name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <Link
                  to={to}
                  className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline"
                >
                  Open →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="stone-thesis-spread">
          <article>
            <div className="stone-section-kicker">A central distinction</div>
            <h2 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.02] md:text-6xl">
              Producing homelessness is not the same as managing homelessness.
            </h2>
            <p className="mt-7 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground">
              Housing affordability, income inadequacy, eviction, institutional discharge, violence,
              benefit interruption, and family-network exhaustion concern pathways into housing
              loss. Shelter, outreach, coordinated entry, encampment operations, enforcement,
              treatment, interim housing, permanent supportive housing, and contracting concern the
              systems that respond afterward. Evidence about one domain cannot automatically answer
              questions about the other.
            </p>
          </article>

          <aside className="bg-[var(--stone-olive-soft)]">
            <img
              src={HOME_IMAGES.bay.src}
              alt={HOME_IMAGES.bay.alt}
              className="mb-6 aspect-[16/9] w-full object-cover grayscale-[18%]"
              loading="lazy"
            />
            <div className="stone-category-label">Four major explanations</div>
            <ol className="mt-4 divide-y divide-[var(--stone-rule)] border-y border-[var(--stone-rule)]">
              {[
                "Housing affordability and displacement",
                "Behavioral health and addiction",
                "Government capacity and accountability",
                "Regional politics and burden shifting",
              ].map((story, index) => (
                <li key={story} className="grid grid-cols-[2.75rem_1fr] gap-3 py-4">
                  <span className="font-mono text-xs text-[var(--stone-olive-dark)]">
                    0{index + 1}
                  </span>
                  <span className="font-serif text-lg leading-snug">{story}</span>
                </li>
              ))}
            </ol>
            <Link
              to="/corpus"
              className="mt-6 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline"
            >
              Read the literature review →
            </Link>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="stone-section-kicker">Recently added</div>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">New evidence and reporting</h2>
            </div>
            <Link
              to="/latest-intake"
              className="text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline"
            >
              See recent additions →
            </Link>
          </div>

          <div className="mt-7">
            {latest.map((record) => (
              <article key={record.legacyId} className="stone-record-row">
                <div className="font-mono text-xs text-[var(--stone-olive-dark)]">
                  {record.year}
                </div>
                <a
                  href={record.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xl leading-snug hover:text-[var(--stone-olive-dark)] hover:underline"
                >
                  {record.title} ↗
                </a>
                <div className="text-sm text-muted-foreground">{record.publisher}</div>
                <div className="text-xs text-muted-foreground">{record.jurisdiction}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="border-y-2 border-[var(--stone-ink)] py-8 text-center">
          <div className="stone-category-label">Public service</div>
          <h2 className="mx-auto mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
            Need assistance, or know something the public record is missing?
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/get-help"
              className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              Get Help
            </Link>
            <Link
              to="/contribute"
              className="border border-primary px-4 py-2 text-sm font-semibold text-primary"
            >
              Contribute information
            </Link>
            <Link
              to="/library"
              className="border border-primary px-4 py-2 text-sm font-semibold text-primary"
            >
              Search the evidence
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Metric({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div>
      <div className="small-caps text-xs">{label}</div>
      <div className="metric-figure mt-1 text-4xl">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{note}</div>
    </div>
  );
}
