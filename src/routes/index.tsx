import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CORPUS_RECORDS,
  CORPUS_RECORD_COUNT,
  corpusIntegrity,
  type CorpusAuditStatus,
} from "@/lib/corpus-ledger";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { COUNTY_ROOMS } from "@/lib/county-rooms";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay Evidence" },
      {
        name: "description",
        content: "The Bay Area observatory for housing, homelessness, displacement, public systems, research evidence, data quality, accountability, and primary documents.",
      },
      { property: "og:title", content: "Bay Evidence" },
      { property: "og:description", content: "Housing · Displacement · Public Systems · Evidence across the nine-county San Francisco Bay Area." },
    ],
  }),
  component: HomePage,
});

const CORE_PRODUCTS = [
  ["Evidence Library", "/library", "A searchable collection of 127 historical sources with direct links, evidence tiers, places, publication years, and publishers."],
  ["Research Corpus", "/corpus", "A 2016–2026 literature review of scholarly findings, competing explanations, accountability, and open questions."],
  ["Bay Data Observatory", "/data", "Indicator definitions, comparisons, geographic architecture, explorer, downloads, dashboard roadmap, and quality controls."],
  ["County Data Rooms", "/counties", "Nine geographic evidence rooms connecting official count sources, county-tagged records, methodology cautions, gaps, and public-record targets."],
  ["Follow the Money", "/follow-the-money", "The fiscal chain from appropriation through contracts, capacity, utilization, durable outcomes, and cost per durable result."],
  ["Document Room", "/documents", "Audits, count materials, methodology documents, court records, official reports, and primary PDFs as evidence objects."],
  ["What Changed?", "/changes", "A monitoring ledger for changes in data, methodology, law, oversight, funding, institutions, and policy."],
  ["Unknowns Registry", "/unknowns", "What the Bay Area still does not know, why each gap matters, who may hold the records, and what would resolve the question."],
  ["Latest Intake", "/latest-intake", "Newly identified materials, clearly marked while they are reviewed for relevance, methodology, and authority."],
] as const;

const DESK_LINKS = [
  ["Evidence Brief", "/evidence-brief", "New research, interpreted carefully."],
  ["Bay Systems Review", "/systems-review", "Institutions, contracts, and performance."],
  ["Week in Evidence", "/week-in-evidence", "The current evidence frontier."],
  ["What Changed?", "/changes", "Material changes, not noise."],
  ["Unknowns", "/unknowns", "Questions the public record still cannot answer."],
] as const;

const HOME_IMAGES = {
  landscape: {
    src: "https://images.unsplash.com/photo-1534050359320-02900022671e?auto=format&fit=crop&w=1400&q=85",
    alt: "Golden Gate Bridge rising above the Bay Area landscape",
    caption: "The Bay Area is one housing and labor market governed through divided local systems.",
  },
  bay: {
    src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1000&q=85",
    alt: "Golden Gate Bridge above San Francisco Bay",
  },
} as const;

const LINK_STATUS_LABELS: Record<CorpusAuditStatus, string> = {
  live: "Link available",
  "platform-unverified": "Availability unconfirmed",
  "fetch-limited": "Access check limited",
  "moved-or-unconfirmed": "Link needs review",
};

function HomePage() {
  const integrity = corpusIntegrity();
  const latest = CORPUS_RECORDS.filter((record) => record.year === 2026)
    .sort((a, b) => b.legacyId - a.legacyId)
    .slice(0, 6);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pt-8 md:pt-12">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2">
          <div className="stone-category-label">The Front Page</div>
          <div className="stone-dateline">Nine counties · 2016–present · public-interest evidence infrastructure</div>
        </div>

        <div className="stone-editorial-grid">
          <article className="stone-feature-lead">
            <div>
              <div className="stone-section-kicker">Cover story</div>
              <h1 className="stone-headline mt-5">The distance between a question and a defensible answer should be shorter.</h1>
              <p className="stone-subhead mt-6 max-w-3xl">
                Bay Evidence brings research, public data, documents, and accountability reporting into one regional evidence system for housing instability, homelessness, displacement, and public systems.
              </p>
            </div>

            <figure className="mt-8 border-t border-border pt-4">
              <img
                src={HOME_IMAGES.landscape.src}
                alt={HOME_IMAGES.landscape.alt}
                className="aspect-[16/7] w-full object-cover grayscale-[18%] contrast-[0.94]"
                fetchPriority="high"
              />
              <figcaption className="mt-2 font-serif text-xs italic leading-relaxed text-muted-foreground">{HOME_IMAGES.landscape.caption}</figcaption>
            </figure>

            <div className="mt-8">
              <p className="stone-deck">
                Research library. Data observatory. Document archive. Accountability desk. Public-records system. Chronology engine. Geographic explorer. Continuously updated intelligence desk. One system, built around provenance rather than volume.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/questions" className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Start with a question</Link>
                <Link to="/library" className="border border-primary px-4 py-2 text-sm font-semibold text-primary">Open the evidence library</Link>
              </div>
            </div>
          </article>

          <aside className="stone-side-column">
            <div className="stone-category-label">Evidence Desk · 2026</div>
            <div className="mt-3">
              {latest.slice(0, 3).map((record) => (
                <article key={record.legacyId} className="stone-mini-story">
                  <div className="stone-dateline">Tier {record.tier} · ID {record.legacyId}</div>
                  <a href={record.url} target="_blank" rel="noopener noreferrer" className="mt-2 block font-serif text-lg leading-snug hover:text-[var(--stone-olive-dark)] hover:underline">
                    {record.title} ↗
                  </a>
                  <div className="mt-2 text-xs text-muted-foreground">{record.publisher}</div>
                </article>
              ))}
            </div>
            <Link to="/timeline" className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open full chronology →</Link>
          </aside>

          <aside>
            <div className="stone-category-label">Inside this edition</div>
            <div className="mt-3 divide-y divide-border border-t border-border">
              {DESK_LINKS.map(([name, to, description]) => (
                <article key={name} className="py-4">
                  <Link to={to} className="font-serif text-lg leading-snug hover:text-[var(--stone-olive-dark)] hover:underline">{name}</Link>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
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
            <h2 id="featured-report-title" className="mt-4 max-w-4xl font-serif text-3xl leading-tight md:text-5xl">
              California at the Edge of the American Housing Crisis
            </h2>
            <p className="mt-4 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground">
              A 2026 literature review of poverty, housing insecurity, and homelessness in the United States, with California as a microcosm and magnifier.
            </p>
            <p className="stone-dateline mt-4">Citizens Transparency Institute of the California San Francisco Bay Area</p>
          </div>
          <div className="mt-6 md:mt-0 md:text-right">
            <a
              href="/reports/california-poverty-homelessness-literature-review-2026.pdf"
              download
              className="inline-flex border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Download the literature review (PDF)
            </a>
            <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Research Report No. 1 · PDF</div>
          </div>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <div className="stone-metric-strip">
          <Metric label="Historical sources" value={String(CORPUS_RECORD_COUNT)} note="direct source links" />
          <Metric label="Source records" value={String(integrity.uniqueCount)} note={integrity.valid ? "complete collection" : "collection needs review"} />
          <Metric label="Counties" value={String(COUNTY_ROOMS.length)} note="regional geographic frame" />
          <Metric label="Evidence tiers" value="5" note="primary through lived-experience media" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="stone-section-kicker">Reader's guide</div>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Begin with the question.</h2>
          </div>
          <p className="max-w-md font-serif text-base italic leading-relaxed text-muted-foreground">
            A public evidence system should not require users to know agency acronyms before they can understand what happened.
          </p>
        </div>

        <div className="stone-question-grid">
          {QUESTION_PATHWAYS.map((item, index) => (
            <article key={item.slug} className="stone-question-card">
              <div className="stone-dateline">Question {String(index + 1).padStart(2, "0")}</div>
              <h3 className="mt-4 max-w-xl font-serif text-3xl leading-[1.06]">{item.question}</h3>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{item.path.slice(0, 6).join(" → ")}</p>
              <Link to="/questions" className="mt-6 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Follow the pathway →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="stone-section-kicker">Departments</div>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl md:text-5xl">One evidence system. Multiple public products.</h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">Each product answers a different question while preserving shared source provenance and version history.</p>
          </div>

          <div className="stone-department-grid mt-8">
            {CORE_PRODUCTS.map(([name, to, description], index) => (
              <article key={name} className="stone-department">
                <div className="stone-number">{String(index + 1).padStart(2, "0")}</div>
                <h3 className="mt-4 font-serif text-2xl leading-tight">{name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <Link to={to} className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open department →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="stone-thesis-spread">
          <article>
            <div className="stone-section-kicker">Central analytical distinction</div>
            <h2 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.02] md:text-6xl">Producing homelessness is not the same as managing homelessness.</h2>
            <p className="mt-7 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground">
              Housing affordability, income inadequacy, eviction, institutional discharge, violence, benefit interruption, and family-network exhaustion concern pathways into housing loss. Shelter, outreach, coordinated entry, encampment operations, enforcement, treatment, interim housing, permanent supportive housing, and contracting concern the systems that respond afterward. Evidence about one domain cannot automatically answer questions about the other.
            </p>
          </article>

          <aside className="bg-[var(--stone-olive-soft)]">
            <img src={HOME_IMAGES.bay.src} alt={HOME_IMAGES.bay.alt} className="mb-6 aspect-[16/9] w-full object-cover grayscale-[25%]" loading="lazy" />
            <div className="stone-category-label">Four competing stories</div>
            <ol className="mt-4 divide-y divide-[var(--stone-rule)] border-y border-[var(--stone-rule)]">
              {[
                "Housing affordability and displacement",
                "Behavioral health and addiction",
                "Government capacity and institutional accountability",
                "Regional political geography and burden shifting",
              ].map((story, index) => (
                <li key={story} className="grid grid-cols-[2.75rem_1fr] gap-3 py-4">
                  <span className="font-mono text-xs text-[var(--stone-olive-dark)]">0{index + 1}</span>
                  <span className="font-serif text-lg leading-snug">{story}</span>
                </li>
              ))}
            </ol>
            <Link to="/corpus" className="mt-6 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Read the critical synthesis →</Link>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="stone-section-kicker">Research frontier</div>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Newly added sources</h2>
            </div>
            <Link to="/timeline" className="text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open the full chronology →</Link>
          </div>

          <div className="mt-7">
            {latest.map((record) => (
              <article key={record.legacyId} className="stone-record-row">
                <div className="font-mono text-xs text-[var(--stone-olive-dark)]">Tier {record.tier}<br />ID {record.legacyId}</div>
                <a href={record.url} target="_blank" rel="noopener noreferrer" className="font-serif text-xl leading-snug hover:text-[var(--stone-olive-dark)] hover:underline">{record.title} ↗</a>
                <div className="text-sm text-muted-foreground">{record.publisher}</div>
                <div className="font-mono text-[10px] uppercase text-muted-foreground">{linkStatusLabel(record.auditStatus)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="border-y-2 border-[var(--stone-ink)] py-8 text-center">
          <div className="stone-category-label">Public service</div>
          <h2 className="mx-auto mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">Need assistance, or know something the record is missing?</h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/get-help" className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Get Help</Link>
            <Link to="/contribute" className="border border-primary px-4 py-2 text-sm font-semibold text-primary">Contribute context</Link>
            <Link to="/library" className="border border-primary px-4 py-2 text-sm font-semibold text-primary">Search the evidence</Link>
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

function linkStatusLabel(status: CorpusAuditStatus) {
  return LINK_STATUS_LABELS[status];
}
