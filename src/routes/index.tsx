import { createFileRoute, Link } from "@tanstack/react-router";
import {
  PUBLIC_CORPUS_RECORDS,
  PUBLIC_CORPUS_RECORD_COUNT,
} from "@/lib/corpus-ledger";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { EditorialImage } from "@/components/editorial-image";
import { HomeResearchCarousel } from "@/components/home-research-carousel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay Evidence" },
      {
        name: "description",
        content: "Research, public data, records, and accountability reporting on housing, homelessness, displacement, and public systems across the San Francisco Bay Area.",
      },
      { property: "og:title", content: "Bay Evidence" },
      { property: "og:description", content: "Housing · Homelessness · Displacement · Public Systems across the nine-county San Francisco Bay Area." },
    ],
  }),
  component: HomePage,
});

const CORE_PRODUCTS = [
<<<<<<< HEAD
  ["Evidence Library", "/library", "The audited 127-record historical source ledger with direct source destinations, evidence tiers, jurisdictions, years, publishers, and audit states."],
  ["Research Corpus", "/corpus", "The critical 2016–2026 literature review: methods, scholarly clusters, competing explanations, accountability findings, research gaps, and synthesis."],
  ["Bay Data Observatory", "/data", "Indicator definitions, comparisons, geographic architecture, explorer, downloads, dashboard roadmap, and quality controls."],
  ["County Data Rooms", "/counties", "Nine geographic evidence rooms joining official sources, county-tagged records, method cautions, gaps, and public-record targets."],
  ["Follow the Money", "/follow-the-money", "The fiscal chain from appropriation through contracts, capacity, utilization, durable outcomes, and cost per durable result."],
  ["Document Room", "/documents", "Audits, count materials, methodology documents, court records, official reports, and primary PDFs as evidence objects."],
  ["What Changed?", "/changes", "A monitoring ledger for changes in data, methodology, law, oversight, funding, institutions, and policy."],
  ["Unknowns Registry", "/unknowns", "What the Bay Area still does not know, why each gap matters, who may hold the records, and what would resolve the question."],
  ["Latest Intake", "/latest-intake", "Continuous discovery with an editorial firewall: candidates remain PENDING_REVIEW until relevance, methodology, and authority are assessed."],
] as const;

const DESK_LINKS = [
  ["Evidence Brief", "/evidence-brief", "New research, interpreted carefully."],
  ["Bay Systems Review", "/systems-review", "Institutions, contracts, and performance."],
  ["Week in Evidence", "/week-in-evidence", "The current evidence frontier."],
  ["What Changed?", "/changes", "Material changes, not noise."],
  ["Unknowns", "/unknowns", "The questions the public record cannot yet answer."],
] as const;

function HomePage() {
  const integrity = corpusIntegrity();
  const latest = CORPUS_RECORDS
=======
  ["Evidence Library", "/library", "Research, public records, journalism, audits, and official data in one searchable collection."],
  ["Research Review", "/corpus", "A critical review of the strongest Bay Area and California homelessness research published since 2016."],
  ["Data", "/data", "Counts, indicators, comparisons, downloads, and county-level data for understanding change over time."],
  ["Places", "/counties", "County-by-county evidence on homelessness, housing pressure, public systems, and local change."],
  ["Follow the Money", "/follow-the-money", "Track public spending from appropriation and contracts to capacity, outcomes, and long-term results."],
  ["Primary Documents", "/documents", "Audits, count reports, court decisions, methodology documents, and government records."],
  ["Updates", "/changes", "Important changes in law, funding, data, oversight, policy, and institutional performance."],
] as const;

const DESK_LINKS = [
  ["Research Reports", "/reports", "Long-form CTI research and analysis."],
  ["Recent Research", "/evidence-brief", "New scholarship and policy analysis."],
  ["Systems Review", "/systems-review", "Institutions, contracts, spending, and performance."],
  ["Current Evidence", "/week-in-evidence", "The newest verified reports and records."],
  ["Oakland Video Library", "/oakland-housing-video-library", "Curated reporting, public forums, and community accounts on Oakland housing."],
] as const;


function HomePage() {
  const latest = PUBLIC_CORPUS_RECORDS
>>>>>>> origin/main
    .filter((record) => record.year === 2026)
    .sort((a, b) => b.legacyId - a.legacyId)
    .slice(0, 6);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pt-8 md:pt-12">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2">
<<<<<<< HEAD
          <div className="stone-category-label">The Front Page</div>
          <div className="stone-dateline">Nine counties · 2016–present · continuously maintained</div>
=======
          <div className="stone-category-label">Bay Area Housing & Homelessness</div>
          <div className="stone-dateline">Nine counties · 2016–present</div>
>>>>>>> origin/main
        </div>

        <div className="stone-editorial-grid">
          <article className="stone-feature-lead">
            <div>
<<<<<<< HEAD
              <div className="stone-section-kicker">Cover story</div>
              <h1 className="stone-headline mt-5">The distance between a question and a defensible answer should be shorter.</h1>
              <p className="stone-subhead mt-6 max-w-3xl">
                Bay Evidence is building a regional public-interest evidence infrastructure for housing instability, homelessness, displacement, and the public systems that produce or respond to them.
              </p>
            </div>

            <div className="mt-10">
              <p className="stone-deck">
                Research library. Data observatory. Document archive. Accountability desk. Public-records system. Chronology engine. Geographic explorer. Continuously updated intelligence desk. One system, built around provenance rather than volume.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/questions" className="signal-button">Start with a question</Link>
                <Link to="/library" className="signal-button-secondary">Open the evidence library</Link>
=======
              <div className="stone-section-kicker">Regional focus</div>
              <h1 className="stone-headline mt-5">What is driving homelessness across the Bay Area—and what is changing?</h1>
              <p className="stone-subhead mt-6 max-w-3xl">
                Research, public data, audits, official records, and accountability reporting on housing instability, homelessness, displacement, and the public systems responding to them.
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
              <figcaption className="mt-2 font-serif text-xs italic leading-relaxed text-muted-foreground">{EDITORIAL_IMAGES.region.caption}</figcaption>
            </figure>

            <div className="mt-8">
              <p className="stone-deck">
                Start with the question: why people lose housing, how homelessness changes by place and time, where public money goes, which programs produce durable results, and what the public record still cannot answer.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/questions" className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Explore key questions</Link>
                <Link to="/library" className="border border-primary px-4 py-2 text-sm font-semibold text-primary">Search the evidence library</Link>
>>>>>>> origin/main
              </div>
            </div>
          </article>

          <aside className="stone-side-column">
<<<<<<< HEAD
            <div className="stone-category-label">Evidence Desk · 2026</div>
            <div className="mt-3">
              {latest.slice(0, 3).map((record) => (
                <article key={record.legacyId} className="stone-mini-story">
                  <div className="stone-dateline">Tier {record.tier} · ID {record.legacyId}</div>
=======
            <div className="stone-category-label">New in 2026</div>
            <div className="mt-3">
              {latest.slice(0, 3).map((record) => (
                <article key={record.legacyId} className="stone-mini-story">
                  <div className="stone-dateline">{record.year} · {record.jurisdiction}</div>
>>>>>>> origin/main
                  <a href={record.url} target="_blank" rel="noopener noreferrer" className="mt-2 block font-serif text-lg leading-snug hover:text-[var(--stone-olive-dark)] hover:underline">
                    {record.title} ↗
                  </a>
                  <div className="mt-2 text-xs text-muted-foreground">{record.publisher}</div>
                </article>
              ))}
            </div>
<<<<<<< HEAD
            <Link to="/timeline" className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open full chronology →</Link>
          </aside>

          <aside>
            <div className="stone-category-label">Inside this edition</div>
=======
            <Link to="/timeline" className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">See the chronology →</Link>
          </aside>

          <aside>
            <div className="stone-category-label">Read & Explore</div>
>>>>>>> origin/main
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
<<<<<<< HEAD

      <section className="mx-auto max-w-7xl px-6">
        <div className="stone-metric-strip">
          <Metric label="Audited historical sources" value={String(CORPUS_RECORD_COUNT)} note="direct source destinations" />
          <Metric label="Unique legacy IDs" value={String(integrity.uniqueCount)} note={integrity.valid ? "integrity gate passed" : "integrity issue detected"} />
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

=======

      <section aria-labelledby="featured-report-title" className="mx-auto max-w-7xl px-6 pt-8">
        <article className="border-y-2 border-[var(--stone-ink)] bg-[var(--stone-olive-soft)] px-6 py-7 md:grid md:grid-cols-[1fr_auto] md:items-end md:gap-10 md:px-8 md:py-9">
          <div>
            <div className="stone-section-kicker">New research report · July 2026</div>
            <h2 id="featured-report-title" className="mt-4 max-w-4xl font-serif text-3xl leading-tight md:text-5xl">
              California at the Edge of the American Housing Crisis
            </h2>
            <p className="mt-4 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground">
              A literature review of poverty, housing insecurity, and homelessness in the United States, with California as a national stress test.
            </p>
            <p className="stone-dateline mt-4">Citizens Transparency Institute of the California San Francisco Bay Area</p>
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
          <Metric label="Verified source links" value={String(PUBLIC_CORPUS_RECORD_COUNT)} note="research, records, data, and reporting" />
          <Metric label="Counties" value={String(COUNTY_ROOMS.length)} note="San Francisco Bay Area" />
          <Metric label="Period covered" value="2016–26" note="historical and current evidence" />
          <Metric label="CTI reports" value="01" note="long-form research series" />
        </div>
      </section>

      <HomeResearchCarousel />

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="stone-section-kicker">Questions that matter</div>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Begin with the question.</h2>
          </div>
          <p className="max-w-md font-serif text-base italic leading-relaxed text-muted-foreground">
            Follow evidence across agencies, counties, years, and institutions without having to begin with a government acronym or program name.
          </p>
        </div>

        <div className="stone-question-grid">
          {QUESTION_PATHWAYS.map((item, index) => (
            <article key={item.slug} className="stone-question-card">
              <div className="stone-dateline">Question {String(index + 1).padStart(2, "0")}</div>
              <h3 className="mt-4 max-w-xl font-serif text-3xl leading-[1.06]">{item.question}</h3>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{item.path.slice(0, 6).join(" → ")}</p>
              <Link to="/questions" className="mt-6 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Explore the question →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="stone-section-kicker">Explore Bay Evidence</div>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl md:text-5xl">Research, data, records, and accountability.</h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">Move from regional patterns to county evidence, public spending, primary documents, and changes in policy or law.</p>
          </div>

>>>>>>> origin/main
          <div className="stone-department-grid mt-8">
            {CORE_PRODUCTS.map(([name, to, description], index) => (
              <article key={name} className="stone-department">
                <div className="stone-number">{String(index + 1).padStart(2, "0")}</div>
                <h3 className="mt-4 font-serif text-2xl leading-tight">{name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
<<<<<<< HEAD
                <Link to={to} className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open department →</Link>
=======
                <Link to={to} className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open →</Link>
>>>>>>> origin/main
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="stone-thesis-spread">
          <article>
<<<<<<< HEAD
            <div className="stone-section-kicker">Central analytical distinction</div>
=======
            <div className="stone-section-kicker">A central distinction</div>
>>>>>>> origin/main
            <h2 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.02] md:text-6xl">Producing homelessness is not the same as managing homelessness.</h2>
            <p className="mt-7 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground">
              Housing affordability, income inadequacy, eviction, institutional discharge, violence, benefit interruption, and family-network exhaustion concern pathways into housing loss. Shelter, outreach, coordinated entry, encampment operations, enforcement, treatment, interim housing, permanent supportive housing, and contracting concern the systems that respond afterward. Evidence about one domain cannot automatically answer questions about the other.
            </p>
          </article>

          <aside className="bg-[var(--stone-olive-soft)]">
<<<<<<< HEAD
            <div className="stone-category-label">Four competing stories</div>
=======
            <EditorialImage image={EDITORIAL_IMAGES.bay} ratio="wide" className="mb-6" />
            <div className="stone-category-label">Four major explanations</div>
>>>>>>> origin/main
            <ol className="mt-4 divide-y divide-[var(--stone-rule)] border-y border-[var(--stone-rule)]">
              {[
                "Housing affordability and displacement",
                "Behavioral health and addiction",
<<<<<<< HEAD
                "Government capacity and institutional accountability",
                "Regional political geography and burden shifting",
=======
                "Government capacity and accountability",
                "Regional politics and burden shifting",
>>>>>>> origin/main
              ].map((story, index) => (
                <li key={story} className="grid grid-cols-[2.75rem_1fr] gap-3 py-4">
                  <span className="font-mono text-xs text-[var(--stone-olive-dark)]">0{index + 1}</span>
                  <span className="font-serif text-lg leading-snug">{story}</span>
                </li>
              ))}
            </ol>
<<<<<<< HEAD
            <Link to="/corpus" className="mt-6 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Read the critical synthesis →</Link>
=======
            <Link to="/corpus" className="mt-6 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Read the literature review →</Link>
>>>>>>> origin/main
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
<<<<<<< HEAD
              <div className="stone-section-kicker">Research frontier</div>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Recent audited records</h2>
            </div>
            <Link to="/timeline" className="text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open the full chronology →</Link>
=======
              <div className="stone-section-kicker">Recently added</div>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">New evidence and reporting</h2>
            </div>
            <Link to="/latest-intake" className="text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">See recent additions →</Link>
>>>>>>> origin/main
          </div>

          <div className="mt-7">
            {latest.map((record) => (
              <article key={record.legacyId} className="stone-record-row">
<<<<<<< HEAD
                <div className="font-mono text-xs text-[var(--stone-olive-dark)]">Tier {record.tier}<br />ID {record.legacyId}</div>
                <a href={record.url} target="_blank" rel="noopener noreferrer" className="font-serif text-xl leading-snug hover:text-[var(--stone-olive-dark)] hover:underline">{record.title} ↗</a>
                <div className="text-sm text-muted-foreground">{record.publisher}</div>
                <div className="font-mono text-[10px] uppercase text-muted-foreground">{record.auditStatus}</div>
=======
                <div className="font-mono text-xs text-[var(--stone-olive-dark)]">{record.year}</div>
                <a href={record.url} target="_blank" rel="noopener noreferrer" className="font-serif text-xl leading-snug hover:text-[var(--stone-olive-dark)] hover:underline">{record.title} ↗</a>
                <div className="text-sm text-muted-foreground">{record.publisher}</div>
                <div className="text-xs text-muted-foreground">{record.jurisdiction}</div>
>>>>>>> origin/main
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="border-y-2 border-[var(--stone-ink)] py-8 text-center">
          <div className="stone-category-label">Public service</div>
<<<<<<< HEAD
          <h2 className="mx-auto mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">Need assistance, or know something the record is missing?</h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/get-help" className="signal-button">Get Help</Link>
            <Link to="/community-input" className="signal-button-secondary">Contribute context</Link>
            <Link to="/search" className="signal-button-secondary">Search Bay Evidence</Link>
=======
          <h2 className="mx-auto mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">Need assistance, or know something the public record is missing?</h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/get-help" className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Get Help</Link>
            <Link to="/contribute" className="border border-primary px-4 py-2 text-sm font-semibold text-primary">Contribute information</Link>
            <Link to="/library" className="border border-primary px-4 py-2 text-sm font-semibold text-primary">Search the evidence</Link>
>>>>>>> origin/main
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
