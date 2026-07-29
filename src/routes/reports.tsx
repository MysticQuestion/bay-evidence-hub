import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { EditorialImage } from "@/components/editorial-image";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Research Reports · Bay Evidence" },
      {
        name: "description",
        content:
          "Evidence Briefs and Follow the Money Briefs published by the Citizens Transparency Institute and Saga Solutions Research through Bay Evidence.",
      },
    ],
  }),
  component: ReportsRoute,
});

function ReportsRoute() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isChild = pathname.replace(/\/$/, "") !== "/reports";
  if (isChild) return <Outlet />;
  return <ReportsArchivePage />;
}

const REPORTS = [
  {
    number: "01",
    series: "Literature Review",
    date: "July 2026",
    title: "California at the Edge of the American Housing Crisis",
    subtitle:
      "A Literature Review of Poverty, Housing Insecurity, and Homelessness in the United States",
    description:
      "A national synthesis using California as a concentrated case of the American homelessness crisis, with an audited bibliography and a California-informed policy framework.",
    route: "/reports/california-at-edge-of-the-american-housing-crisis",
    pdf: "/reports/california-poverty-homelessness-literature-review-2026.pdf",
  },
  {
    number: "02",
    series: "Evidence Brief",
    date: "July 2026",
    title: "Beyond Visibility",
    subtitle:
      "Reconciling San Francisco's 2026 Point-in-Time Reductions with Longitudinal Housing Retention",
    description:
      "An evidence brief connecting San Francisco's 2026 Point-in-Time reductions to shelter expansion, enforcement, HMIS system performance, housing retention, and the rise in family homelessness.",
    route: "/reports/2026-pit-demographic-divergence",
    pdf: "/reports/beyond-visibility-july-2026.pdf",
  },
] as const;

const SERIES = [
  {
    name: "Evidence Brief",
    question: "What does the current record and research show, and with what confidence?",
    cadence: "Bi-weekly (same interval as Follow the Money)",
    filename: "evidence-brief-YYYY-MM-DD.pdf",
  },
  {
    name: "Follow the Money Brief",
    question:
      "Where did the dollars go, who controlled them, and what durable result is documented?",
    cadence: "Bi-weekly (same interval as Evidence Brief)",
    filename: "follow-the-money-brief-YYYY-MM-DD.pdf",
  },
] as const;

function ReportsArchivePage() {
  return (
    <>
      <PageHeader
        eyebrow="Citizens Transparency Institute · Saga Solutions Research"
        title="Research Reports"
        lede="Two equal series: Evidence Briefs (what the record shows) and Follow the Money Briefs (where public dollars went and what durable result is documented)."
      />

      <main className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <EditorialImage image={EDITORIAL_IMAGES.housing} ratio="wide" className="mb-12" />

        <section aria-labelledby="series-title" className="mb-16">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
              Publication system
            </div>
            <h2 id="series-title" className="mt-2 font-serif text-4xl">
              Two equal tracks
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SERIES.map((s) => (
              <article key={s.name} className="border border-border p-6">
                <div className="small-caps text-xs text-brick">{s.name}</div>
                <p className="mt-3 font-serif text-xl leading-snug">{s.question}</p>
                <p className="mt-4 text-sm text-muted-foreground">{s.cadence}</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {s.filename}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Both series use the Beyond Visibility template, ship as separate downloadable PDFs, and
            receive equal placement. See <span className="font-mono text-xs">REPORT_SERIES.md</span>{" "}
            in the repository for production rules.
          </p>
        </section>

        <section aria-labelledby="published-reports-title">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="small-caps text-xs text-[var(--stone-olive-dark)]">2026</div>
              <h2 id="published-reports-title" className="mt-2 font-serif text-4xl">
                Published reports
              </h2>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Citizens Transparency Institute · Saga Solutions Research
            </div>
          </div>

          <div className="divide-y divide-border">
            {REPORTS.map((report) => (
              <article
                key={report.number}
                className="grid gap-6 py-8 md:grid-cols-[6rem_1fr_12rem] md:items-start"
              >
                <div>
                  <div className="font-serif text-5xl leading-none text-[var(--stone-olive-dark)]">
                    {report.number}
                  </div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {report.series}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {report.date}
                  </div>
                  <h3 className="mt-2 max-w-3xl font-serif text-3xl leading-tight">
                    {report.title}
                  </h3>
                  <p className="mt-2 max-w-3xl font-serif text-lg italic leading-relaxed text-muted-foreground">
                    {report.subtitle}
                  </p>
                  <p className="mt-5 max-w-3xl text-sm leading-relaxed text-foreground/80">
                    {report.description}
                  </p>
                </div>
                <div className="flex flex-col gap-3 md:items-stretch">
                  <a
                    href={report.route}
                    className="border border-primary bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                  >
                    Read report online
                  </a>
                  <a
                    href={report.pdf}
                    download
                    className="border border-primary px-4 py-2 text-center text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Download PDF
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="mt-14 border-t border-border pt-6">
          <h2 className="font-serif text-2xl">Work in development</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Proposed investigations are preserved separately from published findings, with scope and
            workflow status in the version-controlled research agenda.
          </p>
          <Link
            to="/research-agenda"
            className="mt-4 inline-block font-semibold text-[var(--stone-olive-dark)] underline"
          >
            Read the research agenda
          </Link>
        </aside>

        <section className="mt-14 grid gap-5 border-t border-border pt-8 md:grid-cols-3">
          <ArchiveLink
            to="/corpus"
            title="Literature Review"
            text="Read the wider 2016–2026 synthesis of Bay Area research and major debates."
          />
          <ArchiveLink
            to="/library"
            title="Evidence Library"
            text="Search research, official records, audits, public data, and reporting."
          />
          <ArchiveLink
            to="/follow-the-money"
            title="Follow the Money"
            text="Accountability chain, chain breaks, and verified spend anchors."
          />
        </section>
      </main>
    </>
  );
}

function ArchiveLink({ to, title, text }: { to: string; title: string; text: string }) {
  return (
    <article className="border-t-2 border-[var(--stone-ink)] pt-4">
      <Link
        to={to}
        className="font-serif text-2xl hover:text-[var(--stone-olive-dark)] hover:underline"
      >
        {title}
      </Link>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </article>
  );
}
