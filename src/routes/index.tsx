import { createFileRoute, Link } from "@tanstack/react-router";
import { SOURCES, COUNTIES, TOPIC_LABEL, type Source } from "@/lib/sources";
import { SectionHeading } from "@/components/editorial";
import { Cite, SourcesList } from "@/components/cite";
import { EvidenceBadge, EvidenceBadgeExplicit } from "@/components/evidence-badge";
import { pitRegionalTotal, PIT_YEARS } from "@/lib/data/pit-counts";
import { RHNA_REGIONAL } from "@/lib/data/rhna";
import { HHAP_HOMEKEY_TOTAL } from "@/lib/data/spending";
import { FEATURED_INVESTIGATIONS } from "@/lib/data/featured-investigations";
import { QUESTION_PATHS } from "@/lib/data/questions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay Evidence — Housing · Displacement · Public Systems · Evidence" },
      { name: "description", content: "Public research observatory for housing, displacement, public systems, and evidence across the nine-county Bay Area, 2016–present. 127-record audited source ledger. A program of the Citizens Transparency Institute." },
      { property: "og:title", content: "Bay Evidence" },
      { property: "og:description", content: "Public research observatory for housing, displacement, public systems, and evidence — nine-county Bay Area, 2016–present." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const latestYear = Math.max(...PIT_YEARS);
  const firstYear = Math.min(...PIT_YEARS);
  const latest = pitRegionalTotal(latestYear);
  const first = pitRegionalTotal(firstYear);
  const pctChange = (((latest.total - first.total) / first.total) * 100).toFixed(0);
  const shortfallPct = (
    ((RHNA_REGIONAL.allocated - RHNA_REGIONAL.permitted) / RHNA_REGIONAL.allocated) *
    100
  ).toFixed(0);

  const totalRecords = SOURCES.length;
  const audits = SOURCES.filter((s: Source) => s.medium === "audit" || s.medium === "grand-jury").length;
  const peerReviewed = SOURCES.filter((s: Source) => s.medium === "peer-reviewed").length;
  const news = [...SOURCES]
    .filter((s: Source) => s.medium === "news")
    .sort((a, b) => b.year - a.year)
    .slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="rule-bottom">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="small-caps mb-4 text-xs text-brick">
            Bay Evidence · a program of the Citizens Transparency Institute
          </div>
          <h1 className="max-w-4xl font-serif text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl">
            Housing. Displacement. Public systems. Evidence.
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            A public research observatory for the nine-county Bay Area,
            2016–present. Every number on this site links to the government
            dashboard, audit, peer-reviewed study, or newsroom investigation
            it came from.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link to="/questions" className="font-semibold text-brick hover:underline">Enter by question →</Link>
            <Link to="/corpus" className="text-muted-foreground hover:text-brick">Read the research corpus →</Link>
            <Link to="/library" className="text-muted-foreground hover:text-brick">Open the evidence library →</Link>
            <Link to="/data" className="text-muted-foreground hover:text-brick">Data observatory →</Link>
            <Link to="/counties" className="text-muted-foreground hover:text-brick">Nine county rooms →</Link>
          </div>
        </div>
      </section>

      {/* Question-based entry points */}
      <section className="rule-bottom bg-brick-soft/20" aria-labelledby="question-entry-heading">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <SectionHeading eyebrow="Enter by question" title="What are you trying to find out?" action={
            <Link to="/questions" className="text-sm font-semibold text-brick hover:underline">All questions →</Link>
          } />
          <h2 id="question-entry-heading" className="sr-only">Question pathways</h2>
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {QUESTION_PATHS.map((q) => (
              <li key={q.slug}>
                <Link to="/questions/$slug" params={{ slug: q.slug }} className="catalog-card hover:catalog-card-hover block h-full">
                  <div className="small-caps text-xs text-brick">Question</div>
                  <div className="mt-2 font-serif text-base leading-snug text-foreground">{q.question}</div>
                  <div className="mt-3 text-xs font-semibold text-brick">Open pathway →</div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Headline stats */}
      <section className="rule-bottom bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat
            label={`People counted (${latestYear})`}
            value={latest.total.toLocaleString()}
            sub={`across all nine counties, single-night PIT`}
            cite={1}
          />
          <Stat
            label={`Change since ${firstYear}`}
            value={`${Number(pctChange) >= 0 ? "+" : ""}${pctChange}%`}
            sub={`regional total, ${firstYear} → ${latestYear}`}
            cite={1}
          />
          <Stat
            label="RHNA shortfall (6th cycle)"
            value={`${shortfallPct}%`}
            sub={`permits issued vs. state target`}
            cite={2}
          />
          <Stat
            label="State $ awarded (HHAP + Homekey)"
            value={`$${(HHAP_HOMEKEY_TOTAL / 1_000_000_000).toFixed(2)}B`}
            sub={`Bay Area share, all rounds`}
            cite={3}
          />
        </div>
      </section>

      {/* Corpus size + intake */}
      <section className="rule-bottom">
        <div className="mx-auto max-w-7xl px-6 py-10 grid gap-4 sm:grid-cols-3">
          <MiniStat label="Audited records" value={totalRecords.toString()} sub="in the historical ledger" />
          <MiniStat label="Government audits & grand-jury" value={audits.toString()} sub="oversight artifacts indexed" />
          <MiniStat label="Peer-reviewed research" value={peerReviewed.toString()} sub="Tier-A university studies" />
        </div>
      </section>

      {/* Orientation — the mandated mega-index */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading eyebrow="Orient yourself" title="Start anywhere" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <OrientCard to="/latest-intake" label="Latest evidence" description="Automated daily discovery queue — PENDING_REVIEW candidates, never auto-published." />
            <OrientCard to="/corpus" label="Research corpus" description="The long-form canonical reading of the audited literature, 2016 – July 7 2026." />
            <OrientCard to="/library" label="Evidence library" description={`Master audited ledger — search and filter every one of the ${totalRecords} records.`} />
            <OrientCard to="/data" label="Data observatory" description="Indicators, dashboards roadmap, maps, comparisons, explorer, and data quality." />
            <OrientCard to="/counties" label="Nine county data rooms" description="Alameda, Contra Costa, Marin, Napa, SF, San Mateo, Santa Clara, Solano, Sonoma." />
            <OrientCard to="/collections" label="Collections" description="Twelve specialized research collections organized by substantive question." />
            <OrientCard to="/money" label="Follow the money" description="Appropriation → agency → program → contract → contractor → deliverable → outcome." />
            <OrientCard to="/documents" label="Document room" description="Every audit, grand-jury report, and primary government document in the corpus." />
            <OrientCard to="/entities" label="Entities" description="Organizations, people, places, properties, programs — the public knowledge graph." />
            <OrientCard to="/claims-evidence" label="Claims vs evidence" description="What would establish the claim, what would undermine it, and what the record shows." />
            <OrientCard to="/unknowns" label="Unknowns registry" description="Explicit registry of what Bay Area data does not yet answer." />
            <OrientCard to="/changes" label="What changed" description="Verified structural, fiscal, methodological, and legal changes with primary sources." />
            <OrientCard to="/editorial" label="Editorial" description="Evidence Brief, Bay Systems Review, Week in Evidence — publishing formats." />
            <OrientCard to="/counts" label="Counts & methods" description="PIT counts by county with methodology notes and the primary PIT warning." />
            <OrientCard to="/timeline" label="Timeline" description="2016 – 2026 chronology — research, policy, audits, journalism, documentary." />
            <OrientCard to="/journalism" label="Journalism" description="Chronological journalism canon, grouped by year." />
            <OrientCard to="/watch-listen" label="Watch & Listen" description="Documentary, video, audio, radio, and first-person reporting." />
            <OrientCard to="/methodology" label="Methodology" description="Evidence hierarchy, PIT/HIC/HMIS, cross-sectional vs longitudinal, audit-status policy." />
            <OrientCard to="/corrections" label="Corrections" description="Grants Pass, Prop C, CASPEH duration bias, PIT cycles, tent-count fallacy." />
          </div>
        </div>
      </section>

      {/* Recent reporting */}
      <section className="rule-top bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading
            eyebrow="Recent reporting"
            title="Latest indexed news"
            action={
              <Link to="/journalism" className="text-sm font-semibold text-brick hover:underline">
                Full journalism canon →
              </Link>
            }
          />
          <ul className="divide-y divide-border rule-top rule-bottom">
            {news.map((s) => (
              <li key={s.id} className="py-4">
                <div className="flex flex-wrap items-baseline gap-2 text-xs text-muted-foreground">
                  <span className="font-mono text-brick">{s.year}</span>
                  <span>·</span>
                  <span className="uppercase tracking-wider">{s.publisher}</span>
                </div>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-serif text-lg text-foreground hover:text-brick"
                >
                  {s.title} ↗
                </a>
                <p className="mt-1 text-sm text-foreground/80">{s.annotation}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured investigations */}
      <section className="rule-top" aria-labelledby="featured-investigations-heading">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading eyebrow="Featured investigations" title="What to read first" />
          <p id="featured-investigations-desc" className="mb-6 max-w-2xl text-sm text-muted-foreground">
            A curated set of primary documents that most other reporting builds on.
            Each entry links to the original and to the collection where it lives
            alongside related evidence.
          </p>
          <h2 id="featured-investigations-heading" className="sr-only">Featured investigations</h2>
          <ol className="grid gap-4 md:grid-cols-2" aria-describedby="featured-investigations-desc">
            {FEATURED_INVESTIGATIONS.map((f, i) => {
              const s = SOURCES.find((x: Source) => x.id === f.sourceId);
              if (!s) return null;
              const titleId = `featured-${f.sourceId}-title`;
              const whyId = `featured-${f.sourceId}-why`;
              const collectionLabel = TOPIC_LABEL[f.collection];
              return (
                <li key={f.sourceId} className="catalog-card flex flex-col">
                  <div className="flex items-baseline gap-3 text-xs text-muted-foreground">
                    <span aria-hidden="true" className="font-mono text-brick">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono">{s.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="uppercase tracking-wider">{s.publisher}</span>
                  </div>
                  <h3 id={titleId} className="mt-2 font-serif text-lg leading-snug text-foreground">
                    {s.title}
                  </h3>
                  <div className="mt-2">
                    <EvidenceBadge source={s} />
                  </div>
                  <p id={whyId} className="mt-2 text-sm leading-relaxed text-foreground/85">
                    {f.why}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-labelledby={`${titleId} open-source-suffix-${f.sourceId}`}
                      aria-describedby={whyId}
                      className="inline-flex items-center gap-1 rounded-sm font-semibold text-brick hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brick focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      Open source
                      <span aria-hidden="true">↗</span>
                      <span id={`open-source-suffix-${f.sourceId}`} className="sr-only">
                        , {s.publisher}, opens in a new tab
                      </span>
                    </a>
                    <Link
                      to="/collections/$slug"
                      params={{ slug: f.collection }}
                      aria-label={`Open the ${collectionLabel} collection`}
                      className="rounded-sm text-muted-foreground hover:text-brick focus:outline-none focus-visible:ring-2 focus-visible:ring-brick focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      Collection: {collectionLabel} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* County navigator */}
      <section className="rule-top bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading eyebrow="Jurisdictions" title="Nine county data rooms" />
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {COUNTIES.map((c) => {
              const count = SOURCES.filter((s: Source) => s.jurisdictions.includes(c)).length;
              const slug = c.toLowerCase().replace(/\s+/g, "-");
              return (
                <Link
                  key={c}
                  to="/counties/$slug"
                  params={{ slug }}
                  className="catalog-card hover:catalog-card-hover flex items-baseline justify-between"
                >
                  <span className="font-serif text-lg text-foreground">{c}</span>
                  <span className="font-mono text-xs text-muted-foreground">{count} records</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6">
        <SourcesList
          sources={[
            { n: 1, label: "HUD CoC Point-in-Time and Housing Inventory Count data", url: "https://www.huduser.gov/portal/datasets/ahar.html", publisher: "HUD USER" },
            { n: 2, label: "RHNA and Housing Element APR data", url: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports", publisher: "California HCD" },
            { n: 3, label: "Homekey Program awards and HHAP allocations", url: "https://www.hcd.ca.gov/grants-and-funding/homekey", publisher: "California HCD / BCSH" },
          ]}
        />
      </div>
    </>
  );
}

function Stat({ label, value, sub, cite }: { label: string; value: string; sub?: string; cite: number }) {
  return (
    <div className="catalog-card">
      <div className="eyebrow">{label}</div>
      <div className="mt-2 metric-figure text-3xl text-foreground">
        {value}
        <Cite n={cite} />
      </div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
      <div className="mt-3">
        <EvidenceBadgeExplicit tier="A" freshness="CURRENT" quality="VERIFIED" />
      </div>
    </div>
  );
}

function MiniStat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="catalog-card">
      <div className="eyebrow">{label}</div>
      <div className="mt-2 metric-figure text-2xl text-foreground">{value}</div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
    </div>
  );
}

function OrientCard({
  to,
  label,
  description,
}: {
  to:
    | "/latest-intake"
    | "/corpus"
    | "/library"
    | "/counties"
    | "/collections"
    | "/spending"
    | "/money"
    | "/counts"
    | "/timeline"
    | "/journalism"
    | "/watch-listen"
    | "/methodology"
    | "/corrections"
    | "/data"
    | "/documents"
    | "/entities"
    | "/claims-evidence"
    | "/unknowns"
    | "/changes"
    | "/editorial";
  label: string;
  description: string;
}) {
  return (
    <Link to={to} className="catalog-card hover:catalog-card-hover block">
      <div className="small-caps text-xs text-brick">{label}</div>
      <p className="mt-2 text-sm text-foreground/85">{description}</p>
      <div className="mt-3 text-xs font-semibold text-brick">Open →</div>
    </Link>
  );
}
