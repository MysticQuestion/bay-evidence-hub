import { createFileRoute, Link } from "@tanstack/react-router";
import { PUBLIC_CORPUS_RECORDS, PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { EditorialImage } from "@/components/editorial-image";
import { BreakingDevelopments } from "@/components/breaking-developments";
import { DataFigure, UnknownState, WhatChanged } from "@/components/editorial";
import { PIT_LOCAL_2026, REGIONAL_2026_SYNTHESIS } from "@/lib/data/pit-local-2026";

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

const DESKS = [
  ["Investigations", "/reports", "Long-form original work"],
  ["Evidence", "/library", "Research, audits, records, literature"],
  ["Data", "/data", "Counts, comparisons, trends"],
  ["Public systems", "/follow-the-money", "Funding, contracts, implementation"],
  ["Places", "/counties", "County and city evidence rooms"],
  ["Help", "/get-help", "Practical resources"],
] as const;

const PLACES = [
  ["Alameda", "Primary coverage", "alameda"],
  ["San Francisco", "Primary coverage", "san-francisco"],
  ["Contra Costa", "Primary coverage", "contra-costa"],
] as const;

function HomePage() {
  const latestCorpus = PUBLIC_CORPUS_RECORDS.filter((record) => record.year === 2026)
    .sort((a, b) => b.legacyId - a.legacyId)
    .slice(0, 5);
  const maxPit = Math.max(...PIT_LOCAL_2026.map((note) => note.total ?? 0));

  return (
    <>
      <section className="mx-auto max-w-3xl px-6 pt-8 md:max-w-7xl md:pt-10">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-3">
          <p className="stone-dateline">Saturday, September 26, 2026</p>
          <p className="stone-dateline">
            Primary coverage · Alameda · San Francisco · Contra Costa
          </p>
        </div>

        <article>
          <div className="stone-section-kicker">What changed · Oakland procurement</div>
          <h1 className="stone-headline mt-4">
            Oakland opens a 2026–28 qualification pool for homelessness-service providers.
          </h1>
          <p className="stone-subhead mt-5">
            The city’s solicitation covers nine service categories. Qualification creates
            eligibility for possible later contracts. It does not award money, and it does not show
            whether a service works.
          </p>
          <p className="stone-dateline mt-4">
            Primary record · City of Oakland · Published September 10, 2026
          </p>

          <div className="mt-8">
            <WhatChanged
              before="Providers needed a current city qualification before they could be considered for later homelessness-service contracts."
              change="On September 10, 2026, Oakland published a request for qualifications covering nine service categories for 2026–28."
              now="A qualification pool is open. Being qualified is not a contract award, an expenditure, or evidence of outcomes."
              unknown="Which organizations will qualify, which later contracts will be awarded, how much will be obligated, and what capacity or housing results follow."
            />
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a
              href="https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brick underline decoration-transparent underline-offset-4 hover:decoration-current"
            >
              Read the city notice
            </a>
            <Link
              to="/changes"
              className="font-semibold underline decoration-transparent underline-offset-4 hover:decoration-current"
            >
              Full change record
            </Link>
          </div>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-12">
        <BreakingDevelopments limit={5} />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,.7fr)]">
          <article className="border-t border-border pt-6">
            <div className="stone-section-kicker">Investigation · Report No. 1</div>
            <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight md:text-4xl">
              California at the Edge of the American Housing Crisis
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              A literature review of poverty, housing insecurity, and homelessness in the United
              States, using California as a national stress test. It separates pathways into housing
              loss from the systems that respond afterward.
            </p>
            <p className="stone-dateline mt-4">Eric-Michael Wilson II · July 2026 · Version 1.1</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <a
                href="/reports/california-at-edge-of-the-american-housing-crisis"
                className="text-brick underline underline-offset-4"
              >
                Read the report
              </a>
              <a
                href="/reports/california-poverty-homelessness-literature-review-2026.pdf"
                download
                className="underline underline-offset-4"
              >
                Download PDF
              </a>
            </div>
          </article>

          <aside className="border-t border-border pt-6">
            <div className="stone-section-kicker">What remains unresolved</div>
            <p className="mt-4 font-serif text-2xl leading-snug">
              A lower visible street count is not, by itself, proof that people were housed and
              stayed housed.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              San Francisco’s 2026 count changed enumeration timing. Person-level retention is not
              in the Point-in-Time release.{" "}
              <UnknownState>longitudinal housing retention</UnknownState>
            </p>
            <Link
              to="/unknowns"
              className="mt-4 inline-block text-sm font-semibold text-brick underline underline-offset-4"
            >
              Open questions
            </Link>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <DataFigure
          title="Local 2026 Point-in-Time totals, where a county released one"
          geography="Bay Area counties"
          period="January 2026 counts, as synthesized July 24, 2026"
          unit="People counted · local estimate, not a census"
          verified="2026-07-24"
          source="San Francisco Chronicle synthesis of county releases. These figures are not the standardized HUD CoC series."
          caveat="Methods differ by county. San Francisco changed to a morning count and is not shown as a standalone total here because the synthesis did not extract one. Marin, Solano, and Santa Clara were still pending. A regional six-county figure of about 23,000, down from about 25,700, includes San Francisco and should not be added to the bars below."
        >
          <div
            className="pit-bars"
            role="img"
            aria-label="Bar comparison of released 2026 local Point-in-Time totals. Alameda 9200, Contra Costa 2260, San Mateo 2200, Sonoma 1951, Napa 428. San Francisco, Marin, Solano, and Santa Clara are not plotted as standalone totals."
          >
            {PIT_LOCAL_2026.map((note) => {
              const width = note.total ? `${Math.max(4, (note.total / maxPit) * 100)}%` : "100%";
              return (
                <div key={note.slug} className={note.total ? "pit-bar" : "pit-bar is-muted"}>
                  <span>{note.county}</span>
                  <i style={{ width }} />
                  <strong>
                    {note.total ? note.total.toLocaleString("en-US") : "Not reported"}
                  </strong>
                </div>
              );
            })}
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[.08em] text-muted-foreground">
            Six-county synthesis, including San Francisco: about{" "}
            {REGIONAL_2026_SYNTHESIS.totalApprox.toLocaleString("en-US")} · prior synthesis about{" "}
            {REGIONAL_2026_SYNTHESIS.priorApprox.toLocaleString("en-US")} · not comparable
            bar-for-bar with the county rows
          </p>
        </DataFigure>
        <p className="mb-10 text-sm">
          <Link to="/data" className="font-semibold text-brick underline underline-offset-4">
            How Bay Evidence treats counts
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-4">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="stone-section-kicker">Evidence added · 2026</div>
            <h2 className="mt-3 font-serif text-3xl">Records entered the library</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              These are public sources under editorial review. They are not Bay Evidence
              investigations. {PUBLIC_CORPUS_RECORD_COUNT} records are in the public library.
            </p>
            <div className="mt-4">
              {latestCorpus.map((record) => (
                <article key={record.legacyId} className="border-b border-border py-3">
                  <div className="stone-dateline">
                    {record.year} · {record.jurisdiction}
                  </div>
                  <a
                    href={record.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block font-serif text-lg leading-snug hover:underline"
                  >
                    {record.title}
                  </a>
                  <div className="mt-1 text-xs text-muted-foreground">{record.publisher}</div>
                </article>
              ))}
            </div>
            <Link
              to="/latest-intake"
              className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
            >
              Recent additions
            </Link>
          </div>

          <div>
            <div className="stone-section-kicker">Oakland desk</div>
            <h2 className="mt-3 font-serif text-3xl">One city, several public systems</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Oakland is a depth area inside a regional publication, not the whole of Bay Evidence.
              The desk connects spending, service requests, housing, and the public record without
              treating them as one program.
            </p>
            <div className="desk-index mt-4">
              <Link to="/oak-311">
                <span>Service requests</span>
                <strong>OAK311</strong>
              </Link>
              <Link to="/spending">
                <span>Money</span>
                <strong>Program spending ledger</strong>
              </Link>
              <Link to="/oakland-housing-video-library">
                <span>Recorded public argument</span>
                <strong>Oakland housing video library</strong>
              </Link>
              <Link to="/follow-the-money">
                <span>Chain of custody</span>
                <strong>Follow the Money · partial</strong>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div>
            <div className="stone-section-kicker">Questions</div>
            <h2 className="mt-3 font-serif text-3xl">Start from the question, not the acronym</h2>
            <ol className="mt-4 divide-y divide-border border-y border-border">
              {QUESTION_PATHWAYS.map((item, index) => (
                <li key={item.slug}>
                  <Link
                    to="/questions/$slug"
                    params={{ slug: item.slug }}
                    className="grid gap-2 py-4 md:grid-cols-[2.5rem_1fr] md:gap-4"
                  >
                    <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                    <span>
                      <span className="font-serif text-xl leading-snug">{item.question}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {item.path.slice(0, 5).join(" · ")}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="stone-section-kicker">Coverage depth</div>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {PLACES.map(([name, depth, slug]) => (
                <li key={name}>
                  <Link to="/counties/$slug" params={{ slug }} className="block py-3">
                    <span className="block font-serif text-lg">{name}</span>
                    <span className="stone-dateline">{depth}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/counties" className="block py-3">
                  <span className="block font-serif text-lg">Other Bay Area counties</span>
                  <span className="stone-dateline">Reference coverage</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-6">
        <div className="stone-section-kicker">Place, not a postcard</div>
        <h2 className="mt-3 max-w-3xl font-serif text-3xl">
          The region is the jurisdiction, not the decoration.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          This photograph is here because Bay Evidence follows systems that cross the water:
          counties, continuums of care, bridges, and budgets. It is not a stand-in for a document, a
          count, or a contract.
        </p>
        <EditorialImage
          image={EDITORIAL_IMAGES.region}
          ratio="wide"
          treatment="editorial"
          className="mt-6"
        />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="stone-section-kicker">Desks</div>
        <div className="desk-index mt-4">
          {DESKS.map(([name, to, note]) => (
            <Link key={name} to={to}>
              <span>{note}</span>
              <strong>{name}</strong>
            </Link>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Corrections stay public. Methods stay attached to the claim. Tips are read; they are not
          automatically published.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <Link to="/corrections" className="underline underline-offset-4">
            Corrections
          </Link>
          <Link to="/methodology" className="underline underline-offset-4">
            Methods
          </Link>
          <Link to="/tips" className="underline underline-offset-4">
            Send a tip
          </Link>
          <Link to="/week-in-evidence" className="underline underline-offset-4">
            Monthly digest
          </Link>
          <Link to="/documents" className="underline underline-offset-4">
            Documents
          </Link>
        </div>
      </section>
    </>
  );
}
