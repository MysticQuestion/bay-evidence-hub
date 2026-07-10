import { createFileRoute, Link } from "@tanstack/react-router";
import { CORPUS_RECORDS, CORPUS_RECORD_COUNT, corpusIntegrity } from "@/lib/corpus-ledger";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { COUNTY_ROOMS } from "@/lib/county-rooms";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay Evidence" },
      {
        name: "description",
        content:
          "The Bay Area observatory for housing, homelessness, displacement, public systems, research evidence, data quality, accountability, and primary documents.",
      },
      { property: "og:title", content: "Bay Evidence" },
      {
        property: "og:description",
        content:
          "Housing · Displacement · Public Systems · Evidence across the nine-county San Francisco Bay Area.",
      },
    ],
  }),
  component: HomePage,
});

const CORE_PRODUCTS = [
  [
    "Evidence Library",
    "/library",
    "A searchable collection of 127 historical sources with direct links, evidence tiers, places, publication years, and publishers.",
  ],
  [
    "Research Corpus",
    "/corpus",
    "A 2016–2026 literature review of scholarly findings, competing explanations, accountability, and open questions.",
  ],
  [
    "Bay Data Observatory",
    "/data",
    "Indicator definitions, comparisons, geographic architecture, data explorer, downloads, dashboard roadmap, and data-quality controls.",
  ],
  [
    "County Data Rooms",
    "/counties",
    "Nine geographic evidence rooms connecting official count sources, county-tagged corpus records, methodology cautions, coverage gaps, and records targets.",
  ],
  [
    "Follow the Money",
    "/follow-the-money",
    "The fiscal chain from appropriation and obligation through contracts, capacity, utilization, durable outcomes, and cost per durable result.",
  ],
  [
    "Document Room",
    "/documents",
    "Audits, count materials, methodology documents, court records, official reports, and primary PDFs as searchable evidence objects.",
  ],
  [
    "What Changed?",
    "/changes",
    "A monitoring ledger for changes in data, methodology, law, oversight, funding, institutions, and policy.",
  ],
  [
    "Unknowns Registry",
    "/unknowns",
    "What the Bay Area still does not know, why each gap matters, likely record holders, methodological obstacles, and what would resolve the question.",
  ],
  [
    "Latest Intake",
    "/latest-intake",
    "Newly identified materials, clearly marked while they are being reviewed for relevance, methodology, and authority.",
  ],
] as const;

const HOME_IMAGES = {
  landscape: {
    src: "https://images.unsplash.com/photo-1534050359320-02900022671e?auto=format&fit=crop&w=1400&q=85",
    alt: "Golden Gate Bridge rising above the Bay Area landscape",
    caption: "Bay Area landscape",
  },
  bay: {
    src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1000&q=85",
    alt: "Golden Gate Bridge above San Francisco Bay",
  },
} as const;

const LINK_STATUS_LABELS: Record<string, string> = {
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
      <section className="rule-bottom">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.1fr_.9fr] md:items-end md:py-24">
          <div>
            <div className="small-caps text-xs text-brick">Nine counties · 2016–present</div>
            <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight md:text-7xl">
              The distance between a question and a defensible answer should be shorter.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Bay Evidence brings together research, public data, documents, and reporting on
              housing instability, homelessness, displacement, and public systems across the Bay
              Area.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <Link
                to="/questions"
                className="border border-brick px-4 py-2 font-semibold text-brick hover:bg-brick hover:text-white"
              >
                Start with a question
              </Link>
              <Link
                to="/library"
                className="border border-border px-4 py-2 font-semibold text-foreground hover:border-brick hover:text-brick"
              >
                Open the evidence library
              </Link>
              <Link
                to="/corpus"
                className="border border-border px-4 py-2 font-semibold text-foreground hover:border-brick hover:text-brick"
              >
                Read the research corpus
              </Link>
            </div>
          </div>
          <figure className="overflow-hidden border border-border bg-muted/25">
            <img
              src={HOME_IMAGES.landscape.src}
              alt={HOME_IMAGES.landscape.alt}
              className="aspect-[4/3] w-full object-cover"
              fetchPriority="high"
            />
            <figcaption className="px-3 py-2 text-xs text-muted-foreground">
              {HOME_IMAGES.landscape.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="rule-bottom bg-muted/25">
        <div className="mx-auto grid max-w-7xl gap-px px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <Metric
            label="Historical sources"
            value={String(CORPUS_RECORD_COUNT)}
            note="direct source links"
          />
          <Metric
            label="Source records"
            value={String(integrity.uniqueCount)}
            note={integrity.valid ? "complete collection" : "collection needs review"}
          />
          <Metric
            label="Counties"
            value={String(COUNTY_ROOMS.length)}
            note="regional geographic frame"
          />
          <Metric label="Evidence tiers" value="5" note="primary through lived-experience media" />
        </div>
      </section>

      <section className="rule-bottom">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="small-caps text-xs text-brick">Begin with the question</div>
          <h2 className="mt-2 font-serif text-4xl">Four ways into the evidence</h2>
          <div className="mt-7 grid gap-px border border-border bg-border md:grid-cols-2">
            {QUESTION_PATHWAYS.map((item) => (
              <article key={item.slug} className="bg-background p-6">
                <h3 className="font-serif text-2xl leading-snug">{item.question}</h3>
                <div className="mt-4 flex flex-wrap gap-1 text-[11px] text-muted-foreground">
                  {item.path.slice(0, 6).map((step) => (
                    <span key={step} className="border border-border px-2 py-1">
                      {step}
                    </span>
                  ))}
                </div>
                <Link
                  to="/questions"
                  className="mt-5 inline-block text-sm font-semibold text-brick hover:underline"
                >
                  Follow the question pathway →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rule-bottom bg-muted/25">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="small-caps text-xs text-brick">Explore the evidence</div>
          <h2 className="mt-2 font-serif text-4xl">Find the material that answers your question</h2>
          <div className="mt-7 divide-y divide-border border-y border-border">
            {CORE_PRODUCTS.map(([name, to, description], index) => (
              <article
                key={name}
                className="grid gap-4 py-6 md:grid-cols-[4rem_16rem_1fr_8rem] md:items-start"
              >
                <div className="font-mono text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="font-serif text-xl leading-snug">{name}</h3>
                <p className="text-sm leading-relaxed text-foreground/80">{description}</p>
                <Link to={to} className="text-sm font-semibold text-brick hover:underline">
                  Open →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rule-bottom">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1fr_.8fr_1fr] lg:items-center">
          <div className="hidden overflow-hidden border border-border bg-muted/25 lg:block">
            <img
              src={HOME_IMAGES.bay.src}
              alt={HOME_IMAGES.bay.alt}
              className="aspect-[3/4] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-2">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
              <div>
                <div className="small-caps text-xs text-brick">A key distinction</div>
                <h2 className="mt-2 font-serif text-4xl">
                  Producing homelessness is not the same as managing homelessness.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-foreground/85">
                  Housing affordability, income inadequacy, eviction, institutional discharge,
                  violence, benefit interruption, and family-network exhaustion concern pathways
                  into housing loss. Shelter, outreach, coordinated entry, encampment operations,
                  enforcement, treatment, interim housing, permanent supportive housing, and
                  contracting concern the systems that respond afterward. Evidence about one domain
                  cannot automatically answer questions about the other.
                </p>
              </div>
              <div>
                <div className="small-caps text-xs text-brick">Four competing stories</div>
                <ol className="mt-4 divide-y divide-border border-y border-border">
                  {[
                    "Housing affordability and displacement",
                    "Behavioral health and addiction",
                    "Government capacity and institutional accountability",
                    "Regional political geography and burden shifting",
                  ].map((story, index) => (
                    <li key={story} className="grid grid-cols-[3rem_1fr] py-4">
                      <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                      <span className="font-serif text-lg">{story}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  to="/corpus"
                  className="mt-5 inline-block text-sm font-semibold text-brick hover:underline"
                >
                  Read the critical synthesis →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="small-caps text-xs text-brick">Recent research</div>
              <h2 className="mt-2 font-serif text-4xl">Newly added sources</h2>
            </div>
            <Link to="/timeline" className="text-sm font-semibold text-brick hover:underline">
              Open the full chronology →
            </Link>
          </div>
          <div className="mt-7 divide-y divide-border border-y border-border">
            {latest.map((record) => (
              <article
                key={record.legacyId}
                className="grid gap-4 py-5 md:grid-cols-[8rem_1fr_14rem_9rem]"
              >
                <div className="font-mono text-xs text-brick">
                  Tier {record.tier} · ID {record.legacyId}
                </div>
                <a
                  href={record.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-lg leading-snug hover:text-brick hover:underline"
                >
                  {record.title} ↗
                </a>
                <div className="text-sm text-muted-foreground">{record.publisher}</div>
                <div className="font-mono text-[10px] text-muted-foreground">
                  {linkStatusLabel(record.auditStatus)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Metric({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="p-4">
      <div className="small-caps text-xs text-muted-foreground">{label}</div>
      <div className="metric-figure mt-1 text-4xl">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{note}</div>
    </div>
  );
}

function linkStatusLabel(status: (typeof CORPUS_RECORDS)[number]["auditStatus"]) {
  return LINK_STATUS_LABELS[status] ?? "Link status unavailable";
}
