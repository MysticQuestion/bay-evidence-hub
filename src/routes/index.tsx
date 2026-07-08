import { createFileRoute, Link } from "@tanstack/react-router";
import { SOURCES, COUNTIES, TOPIC_LABEL, type Topic } from "@/lib/sources";
import { SectionHeading } from "@/components/editorial";
import { Cite, SourcesList } from "@/components/cite";
import { pitRegionalTotal, PIT_YEARS } from "@/lib/data/pit-counts";
import { RHNA_REGIONAL } from "@/lib/data/rhna";
import { HHAP_HOMEKEY_TOTAL } from "@/lib/data/spending";
import { PROGRAMS } from "@/lib/data/program-profiles";

const FEATURED_INVESTIGATIONS: {
  sourceId: string;
  collection: Topic;
  why: string;
}[] = [
  {
    sourceId: "csa-2023-102-1",
    collection: "money-contracts-accountability",
    why: "The state auditor's finding that California can't track outcomes on billions in homelessness spending — the primary document behind most accountability reporting since 2024.",
  },
  {
    sourceId: "sf-cgj-2026",
    collection: "data-methodology",
    why: "A 2026 Civil Grand Jury report on the data and oversight gaps inside San Francisco's homelessness system, with specific findings on HSH's own systems.",
  },
  {
    sourceId: "oak-audit-2022",
    collection: "money-contracts-accountability",
    why: "Oakland's own auditor on how the city delivers homelessness services and manages encampments — read alongside the 2024 follow-up on which recommendations were implemented.",
  },
  {
    sourceId: "sf-controller-shelter-2024",
    collection: "shelter-system",
    why: "The SF Controller's structural assessment of the shelter portfolio and its utilization — the source for most claims about shelter capacity in San Francisco.",
  },
  {
    sourceId: "ucsf-caspeh",
    collection: "causes-pathways",
    why: "The largest representative study of California adults experiencing homelessness in decades. Underpins nearly every population-level claim on causes, income, and health.",
  },
  {
    sourceId: "terner-edge",
    collection: "prevention-inflow",
    why: "Quantifies extremely-low-income Bay Area renters' cost burden and eviction risk — the pipeline into homelessness that inflow-prevention arguments turn on.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay Area Homelessness Evidence Center" },
      { name: "description", content: "Homelessness data, program profiles, and reporting for the nine Bay Area counties, 2016–present. Every claim links to its primary source." },
      { property: "og:title", content: "Bay Area Homelessness Evidence Center" },
      { property: "og:description", content: "Charts, program profiles, and source-linked reporting on homelessness across the nine Bay Area counties." },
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
  const news = [...SOURCES]
    .filter((s) => s.medium === "news")
    .sort((a, b) => b.year - a.year)
    .slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="rule-bottom">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="small-caps mb-4 text-xs text-brick">
            Bay Area · nine counties · 2016–present
          </div>
          <h1 className="max-w-4xl font-serif text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl">
            Homelessness data, programs, and reporting for the Bay Area.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Every number on this site links to the government dashboard, audit,
            or news article it came from.
          </p>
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

      {/* Data pages */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading eyebrow="Data" title="Start with the numbers" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <DataCard to="/counts" label="Counts" description="Point-in-Time counts for each of the nine counties, 2017–2024, with a toggleable line chart." />
            <DataCard to="/housing-gap" label="Housing gap" description="RHNA allocation vs permits issued, 6th cycle (2023–2031)." />
            <DataCard to="/spending" label="Spending" description="HHAP rounds, Homekey rounds, and county budgets with outcomes where published." />
            <DataCard to="/sweeps" label="Sweeps" description="Dated log of major SF, Oakland, and San Jose encampment resolutions." />
            <DataCard to="/oak-311" label="311 live · Oakland" description="Live and recent Oakland OAK 311 encampment-related reports, pulled from the SeeClickFix API." />
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="rule-top bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading
            eyebrow="Programs"
            title="Highlighted programs"
            action={
              <Link to="/programs" className="text-sm font-semibold text-brick hover:underline">
                All programs →
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            {PROGRAMS.map((p) => (
              <Link
                key={p.slug}
                to="/programs/$slug"
                params={{ slug: p.slug }}
                className="catalog-card hover:catalog-card-hover"
              >
                <div className="small-caps text-xs text-brick">{p.jurisdiction}</div>
                <h3 className="mt-1 font-serif text-xl">{p.name}</h3>
                <p className="mt-2 text-sm text-foreground/80">{p.summary}</p>
                <div className="mt-3 text-xs text-muted-foreground">
                  {p.coverage.length} articles · {p.primaryDocs.length} primary documents
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent reporting */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading
            eyebrow="Recent reporting"
            title="Indexed news coverage"
            action={
              <Link to="/sources" search={{ q: "", county: "", topic: "", medium: "news", year: "", cls: "", publisher: "", access: "", tier: "", sort: "newest" }} className="text-sm font-semibold text-brick hover:underline">
                All indexed news →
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
      <section className="rule-top">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading
            eyebrow="Featured investigations"
            title="What to read first"
          />
          <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
            A curated set of primary documents that most other reporting builds on.
            Each entry links to the original and to the collection where it lives
            alongside related evidence.
          </p>
          <ol className="grid gap-4 md:grid-cols-2">
            {FEATURED_INVESTIGATIONS.map((f, i) => {
              const s = SOURCES.find((x) => x.id === f.sourceId);
              if (!s) return null;
              return (
                <li key={f.sourceId} className="catalog-card flex flex-col">
                  <div className="flex items-baseline gap-3 text-xs text-muted-foreground">
                    <span className="font-mono text-brick">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-mono">{s.year}</span>
                    <span aria-hidden>·</span>
                    <span className="uppercase tracking-wider">{s.publisher}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-lg leading-snug text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">{f.why}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brick hover:underline"
                    >
                      Open source ↗
                    </a>
                    <Link
                      to="/sources"
                      search={{ q: "", county: "", topic: f.collection, medium: "", year: "", cls: "", publisher: "", access: "", tier: "", sort: "newest" }}
                      className="text-muted-foreground hover:text-brick"
                    >
                      Collection: {TOPIC_LABEL[f.collection]} →
                    </Link>
                    <Link
                      to="/sources"
                      search={{ q: s.title, county: "", topic: "", medium: "", year: "", cls: "", publisher: "", access: "", tier: "", sort: "relevance" }}
                      className="ml-auto text-muted-foreground hover:text-brick"
                    >
                      Library record →
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Nine-county navigator */}
      <section className="rule-top bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading eyebrow="Jurisdictions" title="Browse by county" />
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {COUNTIES.map((c) => {
              const count = SOURCES.filter((s) => s.jurisdictions.includes(c)).length;
              return (
                <Link
                  key={c}
                  to="/sources"
                  search={{ q: "", county: c, topic: "", medium: "", year: "", cls: "", publisher: "", access: "", tier: "", sort: "newest" }}
                  className="catalog-card hover:catalog-card-hover flex items-baseline justify-between"
                >
                  <span className="font-serif text-lg text-foreground">{c}</span>
                  <span className="font-mono text-xs text-muted-foreground">{count} sources</span>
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
      <div className="small-caps text-xs text-brick">{label}</div>
      <div className="mt-2 font-serif text-3xl font-semibold text-foreground">
        {value}
        <Cite n={cite} />
      </div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
    </div>
  );
}

function DataCard({ to, label, description }: { to: "/counts" | "/housing-gap" | "/spending" | "/sweeps" | "/oak-311"; label: string; description: string }) {
  return (
    <Link to={to} className="catalog-card hover:catalog-card-hover block">
      <div className="small-caps text-xs text-brick">{label}</div>
      <p className="mt-2 text-sm text-foreground/85">{description}</p>
      <div className="mt-3 text-xs font-semibold text-brick">Open →</div>
    </Link>
  );
}
