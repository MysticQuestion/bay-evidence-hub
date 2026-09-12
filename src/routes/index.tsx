import { createFileRoute, Link } from "@tanstack/react-router";
import { PUBLIC_CORPUS_RECORDS, PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { EditorialImage } from "@/components/editorial-image";
import { HomeResearchCarousel } from "@/components/home-research-carousel";
import { BreakingDevelopments } from "@/components/breaking-developments";
import { HOME_RESEARCH_AND_REPORTING } from "@/lib/home-feed";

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
          "Independent investigative research, public records, data, and accountability reporting on homelessness, housing instability, displacement, and public systems in the San Francisco Bay Area.",
      },
      {
        property: "og:title",
        content: "Bay Evidence — Investigative research on homelessness and public systems",
      },
      {
        property: "og:description",
        content:
          "Original research and accountability reporting backed by public records, data, explicit methods, and a public corrections record.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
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
    "Evidence rooms for Alameda, San Francisco, and Contra Costa, with coverage depth disclosed by place rather than implied to be uniform.",
  ],
  [
    "Follow the Money · partial ledger",
    "/follow-the-money",
    "A framework and partial ledger connecting appropriations, contracts, capacity, and documented outcomes without pretending the expenditure record is complete.",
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
  [
    "Investigations & Reports",
    "/reports",
    "Original Bay Evidence long-form research and accountability work.",
  ],
  ["Recent Research", "/evidence-brief", "New scholarship and policy analysis."],
  ["Systems Review", "/systems-review", "Institutions, contracts, spending, and performance."],
  ["Current Evidence", "/week-in-evidence", "The newest verified reports and records."],
  [
    "Oakland Video Library",
    "/oakland-housing-video-library",
    "Curated reporting, public forums, and community accounts on Oakland housing.",
  ],
] as const;

const PRIMARY_SOURCE_PUBLISHERS = new Set([
  "City of Oakland",
  "City and County of San Francisco",
  "County of Marin",
]);

function HomePage() {
  const latestNews = HOME_RESEARCH_AND_REPORTING.filter(
    (item) => item.kind !== "Research report",
  ).slice(0, 3);
  const latestCorpus = PUBLIC_CORPUS_RECORDS.filter((record) => record.year === 2026)
    .sort((a, b) => b.legacyId - a.legacyId)
    .slice(0, 6);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pt-8 md:pt-12">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2">
          <div className="stone-category-label">Homelessness · Housing · Public Systems</div>
          <div className="stone-dateline">
            Initial focus: Alameda · San Francisco · Contra Costa
          </div>
        </div>

        <div className="stone-editorial-grid">
          <article className="stone-feature-lead">
            <div>
              <div className="stone-section-kicker">Oakland · Public procurement</div>
              <h1 className="stone-headline mt-5">
                Oakland opens its 2026–28 qualification pool for homelessness-service providers.
              </h1>
              <p className="stone-subhead mt-6 max-w-3xl">
                The city’s new solicitation covers nine service categories. Qualification
                establishes eligibility for possible later contracts; it does not award funding or
                demonstrate program results.
              </p>
            </div>

            <EditorialImage
              image={EDITORIAL_IMAGES.region}
              ratio="wide"
              eager
              className="mt-8 border-t border-border pt-4"
            />

            <div className="mt-8">
              <div className="font-mono text-[10px] uppercase tracking-[.14em] text-muted-foreground">
                Primary record · Published September 10, 2026
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  Read the city procurement notice ↗
                </a>
                <Link
                  to="/changes"
                  className="border border-primary px-4 py-2 text-sm font-semibold text-primary"
                >
                  See what changed
                </Link>
              </div>
            </div>
          </article>

          <aside className="stone-side-column">
            <div className="stone-category-label">From other newsrooms</div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Curated for research value. These items are not Bay Evidence reporting.
            </p>
            <div className="mt-3">
              {latestNews.map((record) => (
                <article key={record.id} className="stone-mini-story">
                  <div className="font-mono text-[9px] font-semibold uppercase tracking-[.14em] text-[var(--stone-olive-dark)]">
                    {PRIMARY_SOURCE_PUBLISHERS.has(record.publisher)
                      ? "Primary record"
                      : "External reporting"}
                  </div>
                  <div className="stone-dateline mt-1">
                    {record.publisher} · {record.publishedAt} · {record.geography}
                  </div>
                  <a
                    href={record.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block font-serif text-lg leading-snug hover:text-[var(--stone-olive-dark)] hover:underline"
                  >
                    {record.title} ↗
                  </a>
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
            <div className="stone-category-label">Research desk</div>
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
            <div className="stone-section-kicker">Research · Original · Report No. 1</div>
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
              Eric-Michael Wilson II · Published July 2026 · Version 1.1
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 md:mt-0 md:items-stretch">
            <a
              href="/reports/california-at-edge-of-the-american-housing-crisis"
              className="inline-flex justify-center border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Read report online
            </a>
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
            label="Evidence records"
            value={String(PUBLIC_CORPUS_RECORD_COUNT)}
            note="research, records, data, and reporting"
          />
          <Metric
            label="Launch geography"
            value="03"
            note="county coverage depth varies; see Places"
          />
          <Metric label="Period covered" value="2016–26" note="historical and current evidence" />
          <Metric
            label="Report archive"
            value="03"
            note="two Bay Evidence reports and one CTI analysis"
          />
        </div>
      </section>

      <BreakingDevelopments />

      <HomeResearchCarousel />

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
                to="/questions/$slug"
                params={{ slug: item.slug }}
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
              Move from county evidence to public spending, primary documents, and changes in policy
              or law.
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
              <div className="stone-section-kicker">External evidence intake</div>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">
                New records, research, and reporting
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Items below are evidence-library additions and may come from public agencies,
                researchers, or other newsrooms. They are not presented as Bay Evidence original
                reporting.
              </p>
            </div>
            <Link
              to="/latest-intake"
              className="text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline"
            >
              See recent additions →
            </Link>
          </div>

          <div className="mt-7">
            {latestCorpus.map((record) => (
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
          <div className="stone-category-label">Public service & accountability</div>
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
              to="/tips"
              className="border border-primary px-4 py-2 text-sm font-semibold text-primary"
            >
              Send a tip
            </Link>
            <Link
              to="/library"
              className="border border-primary px-4 py-2 text-sm font-semibold text-primary"
            >
              Search the evidence
            </Link>
            <Link
              to="/standards"
              className="border border-primary px-4 py-2 text-sm font-semibold text-primary"
            >
              Editorial standards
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
