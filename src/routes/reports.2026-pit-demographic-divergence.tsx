import { createFileRoute, Link } from "@tanstack/react-router";
import { EditorialImage } from "@/components/editorial-image";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";

const PDF_URL = "/reports/beyond-visibility-july-2026.pdf";
const REPORT_URL = "https://bayevidence.com/reports/2026-pit-demographic-divergence";
const AUTHOR = "Pure Street™";
const REPORT_TITLE = "Beyond Visibility";
const REPORT_SUBTITLE =
  "Reconciling San Francisco's 2026 Point-in-Time Reductions with Longitudinal Housing Retention";

export const Route = createFileRoute("/reports/2026-pit-demographic-divergence")({
  head: () => ({
    meta: [
      { title: `${REPORT_TITLE} · Bay Evidence` },
      {
        name: "description",
        content:
          "A descriptive synthesis of San Francisco's 2026 Point-in-Time results. The brief does not contain person-level longitudinal housing-retention data or establish causal effects.",
      },
      { name: "citation_title", content: REPORT_TITLE },
      { name: "citation_author", content: AUTHOR },
      { name: "citation_publication_date", content: "2026/07/11" },
      { name: "citation_pdf_url", content: `https://bayevidence.com${PDF_URL}` },
      { property: "og:title", content: REPORT_TITLE },
      { property: "og:description", content: REPORT_SUBTITLE },
      { property: "og:type", content: "article" },
      { property: "og:url", content: REPORT_URL },
    ],
  }),
  component: ReportPage,
});

const METRICS = [
  ["-22%", "San Francisco unsheltered homelessness", "Reported change from 2024 to 2026"],
  ["-85%", "People identified in tents or outdoor structures", "Reported decline from the 2024 count"],
  ["+15%", "Families experiencing homelessness", "465 families counted in 2026, up from 405"],
  ["-4%", "Total homelessness in San Francisco", "A much smaller decline than the unsheltered change"],
] as const;

const FINDINGS = [
  {
    title: "The street decline is larger than the overall decline.",
    text: "The 22 percent reduction in unsheltered homelessness occurred while total homelessness fell only 4 percent. That aggregate divergence is compatible with different sheltered, unsheltered, vehicle, and other category patterns, but the PIT tables do not track individual movement or explain why the categories changed.",
  },
  {
    title: "Tent disappearance is not the same measure as housing resolution.",
    text: "The roughly 85 percent decline in people identified in tents occurred during a period of added shelter capacity and increased encampment enforcement. Available public data do not identify the contribution of either factor or establish that a removed tent produced a durable housing exit.",
  },
  {
    title: "Family homelessness follows a different economic pathway.",
    text: "Families can appear in vehicle, doubled-up, or family-shelter settings that differ from visible sidewalk encampments. Broader research identifies rent burden, eviction risk, child-care costs, immigration-related instability, and scarce family-sized subsidized units as plausible pressures; the PIT tables do not establish which pressure drove the 2026 increase.",
  },
  {
    title: "Local systems did not move in lockstep.",
    text: "San Francisco, Alameda County, Contra Costa County, and neighboring jurisdictions reported different directional changes. Shelter supply, housing production, enforcement, and count methods may contribute, but the published counts do not isolate their effects.",
  },
  {
    title: "The full report documents a changed method, not a bridge to 2024.",
    text: "The city's full report describes a survey-first canvass from 5 a.m. to 10 a.m., 373 direct interviews, HMIS matching that expanded demographic data to 796 people, and weighting for vehicles and structures. It does not quantify how those procedures compare with 2024, so causal and trend claims still require caution.",
  },
] as const;

const FACTORS = [
  [
    "Shelter expansion",
    "City records document added shelter and interim capacity during the comparison period. The PIT tables do not establish how much that change contributed to the sheltered or unsheltered totals.",
  ],
  [
    "Encampment enforcement",
    "Encampment enforcement increased after Grants Pass during the comparison period. That sequence is documented, but available records do not establish that enforcement caused the tent decline or quantify regional displacement.",
  ],
  [
    "Permanent-housing bottlenecks",
    "Available placement totals do not show an increase commensurate with the visible street reduction. Comparable person-level retention data are needed before characterizing the difference as a durable-exit gap.",
  ],
  [
    "Family housing economics",
    "High rents, low vacancy, income volatility, and limited family-sized affordable units are plausible upstream pressures identified in broader evidence. The 2026 PIT tables do not attribute new family homelessness to any one factor.",
  ],
  [
    "Vehicle homelessness",
    "Families living in cars and RVs are counted differently from tent residents and can remain hidden from shelter waitlists and conventional outreach.",
  ],
  [
    "Count design",
    "A single-night estimate is sensitive to timing, volunteer deployment, occupancy assumptions, weather, enforcement activity, and who can be observed or interviewed.",
  ],
] as const;

const SOURCES = [
  [
    "San Francisco 2026 Point-in-Time Count full community report",
    "https://media.api.sf.gov/documents/San_Francisco_2026_Point-in-Time_Count_Report.pdf",
  ],
  [
    "San Francisco 2026 PIT preliminary results",
    "https://www.sf.gov/2026-point-in-time-count-preliminary-results",
  ],
  [
    "San Francisco Homelessness Oversight Commission data report",
    "https://media.api.sf.gov/documents/Agenda_Item_12_Data_Officer_Report.pdf",
  ],
  [
    "KQED reporting on San Francisco's 2026 count",
    "https://www.kqed.org/news/12083310/fewer-people-are-sleeping-on-san-francisco-streets-but-family-homelessness-is-up",
  ],
  [
    "Alameda County 2026 PIT summary",
    "https://weblink.alamedacountyca.gov/ACHHS/DocView.aspx?id=484&dbid=0&repo=ACH-DocumentLibrary",
  ],
  [
    "San Mateo County 2026 homelessness totals",
    "https://www.smcgov.org/ceo/news/2026-homelessness-totals",
  ],
] as const;

function ReportPage() {
  return (
    <main>
      <div className="mx-auto max-w-7xl px-6 pt-6">
        <a
          href="/reports"
          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--stone-olive-dark)] hover:underline"
        >
          ← Back to all reports
        </a>
      </div>

      <section className="border-b border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-10 md:py-16">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <Link to="/reports" className="hover:text-foreground hover:underline">
              Research Reports
            </Link>
            <span>·</span>
            <span>Evidence Brief No. 2</span>
            <span>·</span>
            <span>July 2026</span>
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_19rem] lg:items-end">
            <div>
              <div className="stone-section-kicker">Bay Evidence evidence brief</div>
              <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[0.98] tracking-[-0.035em] md:text-7xl">
                {REPORT_TITLE}
              </h1>
              <p className="mt-6 max-w-4xl font-serif text-2xl italic leading-relaxed text-muted-foreground">
                {REPORT_SUBTITLE}
              </p>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
                The 2026 results do not describe one uniform improvement. They show different movements
                across cross-sectional measurement categories: fewer people observed in tents and on
                sidewalks, more people counted in sheltered settings, and more families without stable housing.
                The records do not establish that the same people moved between those categories.
              </p>
              <p className="mt-5 max-w-3xl border-l-2 border-brick pl-4 text-sm leading-relaxed text-foreground/85">
                <strong>Evidence status · updated November 8, 2026:</strong> San Francisco's full 57-page
                community report now verifies the count composition, survey-first field method, sample sizes,
                HMIS matching, and weighting approach. It still does not provide person-level longitudinal
                housing-retention data, a causal evaluation, or a bridge analysis quantifying comparability
                with 2024. The downloadable July PDF remains the original publication; this page carries the
                later documentary update.
              </p>
            </div>

            <aside className="border-t-2 border-[var(--stone-ink)] pt-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Author and publication
              </div>
              <p className="mt-2 font-serif text-lg leading-relaxed">{AUTHOR}</p>
              <p className="mt-1 text-sm text-muted-foreground">Bay Evidence · Descriptive evidence brief</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Citizens Transparency Institute is the working name of the civic-accountability project housing Bay Evidence; formal legal and governance structure remains in development.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={PDF_URL}
                  download
                  className="border border-primary bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  Download the full PDF
                </a>
                <a
                  href={PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-primary px-4 py-3 text-center text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Open PDF in browser
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-8 md:pt-10">
        <EditorialImage
          image={EDITORIAL_IMAGES.housing}
          ratio="wide"
          treatment="immersive"
          eager
          className="mx-auto max-w-6xl"
        />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <aside>
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Central finding</div>
          </aside>
          <div>
            <p className="max-w-4xl font-serif text-3xl leading-[1.22] md:text-4xl">
              San Francisco appears to have reduced visible street homelessness faster than it reduced homelessness itself.
            </p>
            <p className="mt-6 max-w-4xl text-base leading-relaxed text-foreground/80">
              One plausible interpretation combines expanded shelter and interim capacity, encampment and
              vehicle interventions, continued barriers to permanent housing, severe economic pressure on
              families, and count-method changes. The available records do not isolate the contribution of
              each factor or show that visible street reductions produced durable housing retention.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="stone-section-kicker">Reported changes</div>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Four numbers, two different stories</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {METRICS.map(([value, label, note]) => (
              <article key={label} className="border-t-2 border-[var(--stone-ink)] bg-background p-5">
                <div className="font-serif text-5xl text-[var(--stone-olive-dark)]">{value}</div>
                <h3 className="mt-4 font-serif text-xl leading-tight">{label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <aside>
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Executive findings</div>
          </aside>
          <div className="divide-y divide-border border-y border-border">
            {FINDINGS.map((finding, index) => (
              <article key={finding.title} className="grid gap-3 py-6 md:grid-cols-[3.5rem_1fr]">
                <div className="font-serif text-3xl text-[var(--stone-olive-dark)]">0{index + 1}</div>
                <div>
                  <h2 className="font-serif text-2xl leading-tight">{finding.title}</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{finding.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="stone-section-kicker">Causal assessment</div>
          <h2 className="mt-3 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
            Concurrent trends can be produced by different parts of the homelessness system.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {FACTORS.map(([title, text]) => (
              <article key={title} className="border-t-2 border-[var(--stone-ink)] bg-background p-5">
                <h3 className="font-serif text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <aside>
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Interpretive caution</div>
          </aside>
          <div>
            <h2 className="font-serif text-4xl">A PIT decline is not automatically a durable housing outcome.</h2>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-foreground/80">
              The test of progress is not only whether fewer people are counted outdoors on one January
              morning. It is whether entries into homelessness fall, permanent housing exits rise,
              returns to homelessness decline, families remain connected to schools and services, and
              people are not simply displaced across neighborhoods or county lines.
            </p>
            <div className="mt-8 border-l-4 border-[var(--stone-olive-dark)] bg-[var(--stone-paper-light)] p-6">
              <p className="font-serif text-2xl leading-relaxed">
                The available evidence supports a finding of real operational change, but not a claim that San Francisco has reduced every form of homelessness by 22 percent.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="stone-section-kicker">Selected sources</div>
          <h2 className="mt-3 font-serif text-4xl">Source record</h2>
          <div className="mt-7 divide-y divide-border border-y border-border">
            {SOURCES.map(([title, href]) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid gap-2 py-4 hover:text-[var(--stone-olive-dark)] md:grid-cols-[1fr_auto]"
              >
                <span className="font-semibold">{title}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Open source ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t-2 border-[var(--stone-ink)] pt-8">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Evidence Brief No. 2</div>
            <p className="mt-2 max-w-2xl font-serif text-2xl">Read the complete analysis, references, methodology, and policy implications.</p>
          </div>
          <a
            href={PDF_URL}
            download
            className="border border-primary bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Download PDF
          </a>
        </div>
      </section>
    </main>
  );
}
