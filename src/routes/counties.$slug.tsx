import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SOURCES, type County, type Source } from "@/lib/sources";
import { PageHeader, SectionHeading, MethodCallout } from "@/components/editorial";
import { SourceCard } from "@/components/source-card";

const SLUG_TO_COUNTY: Record<string, County> = {
  "alameda": "Alameda",
  "contra-costa": "Contra Costa",
  "marin": "Marin",
  "napa": "Napa",
  "san-francisco": "San Francisco",
  "san-mateo": "San Mateo",
  "santa-clara": "Santa Clara",
  "solano": "Solano",
  "sonoma": "Sonoma",
};

const OFFICIAL_PIT: Record<County, { label: string; url: string } | null> = {
  "Alameda": { label: "Alameda County PIT", url: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/" },
  "Contra Costa": { label: "Contra Costa Homeless Count", url: "https://cchealth.org/h3/" },
  "Marin": { label: "Marin County HHS — surveys & reports", url: "https://hhs.marincounty.gov/divisions/homelessness-and-coordinated-care/read-surveys-and-reports" },
  "Napa": { label: "County of Napa — PIT release", url: "https://www.napacounty.gov/m/newsflash/Home/Detail/732" },
  "San Francisco": { label: "SF PIT", url: "https://www.sf.gov/san-francisco-point-time-pit-count" },
  "San Mateo": { label: "San Mateo County one-day count", url: "https://www.smcgov.org/ceo/news/county-releases-data-2024-one-day-homeless-count" },
  "Santa Clara": { label: "Santa Clara County OSH — PIT", url: "https://osh.santaclaracounty.gov/data-and-reports/point-time-count" },
  "Solano": { label: "CAP Solano JPA — 2024 PIT report", url: "https://www.capsolanojpa.gov/wp-content/uploads/2025/02/2024-Solano-Point-in-Time-Count-Report-FINAL-REVISED-optimized-8-19-24.pdf" },
  "Sonoma": { label: "Sonoma County CDC homeless services", url: "https://sonomacounty.ca.gov/administrative-support-and-fiscal-services/community-development-commission/homeless-services" },
  "Regional (Bay Area)": null,
  "California": null,
  "United States": null,
};

const PRA_TARGETS: Record<County, string[]> = {
  "Alameda": ["Oakland City Auditor annual work plans", "Alameda County OHCS contracts >$100k"],
  "Contra Costa": ["H3 contracts and outcome reporting"],
  "Marin": ["Marin HHS shelter contracts"],
  "Napa": ["Napa County CoC contracts"],
  "San Francisco": ["HSH contract portfolio", "Controller HSH quarterly work products", "Civil Grand Jury source documents"],
  "San Mateo": ["SMC HSA Center on Homelessness shelter contracts"],
  "Santa Clara": ["SCC OSH contracts and PSH placement outcomes"],
  "Solano": ["CAP Solano JPA contracts"],
  "Sonoma": ["Sonoma CDC homeless services contracts"],
  "Regional (Bay Area)": [],
  "California": [],
  "United States": [],
};

export const Route = createFileRoute("/counties/$slug")({
  loader: ({ params }) => {
    const county = SLUG_TO_COUNTY[params.slug];
    if (!county) throw notFound();
    const records: Source[] = SOURCES.filter((s) => s.jurisdictions.includes(county)).sort(
      (a, b) => b.year - a.year,
    );
    return { county, records };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "County not found · Bay Evidence" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${loaderData.county} — county data room · Bay Evidence` },
        { name: "description", content: `Bay Evidence data room for ${loaderData.county}: official PIT destinations, audits, journalism, and coverage gaps.` },
        { property: "og:title", content: `${loaderData.county} data room · Bay Evidence` },
        { property: "og:description", content: `Bay Evidence data room for ${loaderData.county}.` },
      ],
    };
  },
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h1 className="font-serif text-2xl text-foreground">Data room failed to load</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h1 className="font-serif text-2xl text-foreground">County not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        <Link to="/counties" className="text-brick hover:underline">Browse the nine county data rooms →</Link>
      </p>
    </div>
  ),
  component: CountyRoom,
});

function CountyRoom() {
  const data = Route.useLoaderData() as { county: County; records: Source[] };
  const { county, records } = data;
  const pit = OFFICIAL_PIT[county];
  const pra = PRA_TARGETS[county] ?? [];

  const audits = records.filter((s) => s.medium === "audit" || s.medium === "grand-jury");
  const journalism = records.filter((s) => s.medium === "news");
  const peerReviewed = records.filter((s) => s.medium === "peer-reviewed");
  const other = records.filter(
    (s) => !audits.includes(s) && !journalism.includes(s) && !peerReviewed.includes(s),
  );

  const gaps = records.filter(
    (s) => s.auditStatus === "moved-or-unconfirmed" || s.auditStatus === "platform-unverified",
  );

  return (
    <>
      <PageHeader
        eyebrow="County data room"
        title={county}
        lede={`${records.length} audited records tagged to ${county}. Every count, audit, and article traces to its source.`}
      >
        <Link to="/counties" className="small-caps text-xs text-brick hover:underline">
          ← All counties
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-6 py-10">
        {pit && (
          <MethodCallout title="Official PIT destination">
            The canonical point-in-time count landing page for {county} is{" "}
            <a href={pit.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brick hover:underline">
              {pit.label} ↗
            </a>
            . Local PIT methodologies vary — always read the county's own methodology
            note before comparing across counties or years, and see the{" "}
            <Link to="/methodology" className="text-brick hover:underline">methodology page</Link>{" "}
            for the primary PIT warning.
          </MethodCallout>
        )}

        {audits.length > 0 && (
          <section className="mt-8">
            <SectionHeading eyebrow="Audits & oversight" title="Audits, grand jury, controller" />
            <div className="grid gap-4 md:grid-cols-2">
              {audits.map((s) => <SourceCard key={s.id} source={s} />)}
            </div>
          </section>
        )}

        {peerReviewed.length > 0 && (
          <section className="mt-10">
            <SectionHeading eyebrow="Peer-reviewed" title="University research on this jurisdiction" />
            <div className="grid gap-4 md:grid-cols-2">
              {peerReviewed.map((s) => <SourceCard key={s.id} source={s} />)}
            </div>
          </section>
        )}

        {journalism.length > 0 && (
          <section className="mt-10">
            <SectionHeading eyebrow="Journalism" title="Beat reporting" />
            <div className="grid gap-4 md:grid-cols-2">
              {journalism.map((s) => <SourceCard key={s.id} source={s} />)}
            </div>
          </section>
        )}

        {other.length > 0 && (
          <section className="mt-10">
            <SectionHeading eyebrow="Other records" title="Datasets, government pages, reports, briefs" />
            <div className="grid gap-4 md:grid-cols-2">
              {other.map((s) => <SourceCard key={s.id} source={s} />)}
            </div>
          </section>
        )}

        {pra.length > 0 && (
          <section className="mt-10">
            <SectionHeading eyebrow="Public records" title="Contract and public-record targets" />
            <ul className="ml-4 list-disc space-y-1 text-sm text-foreground">
              {pra.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              Bay Evidence tracks these as candidate targets for California
              Public Records Act (CPRA) requests. Contact the Citizens Transparency
              Institute to co-file.
            </p>
          </section>
        )}

        <section className="mt-10">
          <SectionHeading eyebrow="Coverage gaps" title="Known gaps in this room" />
          {gaps.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No records currently flagged as moved-or-unconfirmed or platform-unverified for {county}.
            </p>
          ) : (
            <ul className="ml-4 list-disc space-y-1 text-sm text-foreground">
              {gaps.map((g) => (
                <li key={g.id}>
                  <span className="font-mono text-xs text-muted-foreground">[{g.auditStatus}]</span>{" "}
                  {g.title} — <span className="text-muted-foreground">{g.publisher}, {g.year}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
