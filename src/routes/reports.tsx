import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { ALL_ONLINE_REPORTS } from "@/lib/reports/weekly-syntheses";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Research Reports · Bay Evidence" },
      {
        name: "description",
        content:
          "Published Bay Evidence and Citizens Transparency Institute research, with scope, methods, sources, and available formats disclosed for each work.",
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

const ORIGINAL_REPORTS = [
  {
    number: "01",
    series: "Literature Review",
    date: "July 2026",
    status: "Published",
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
    status: "Published · method advisory",
    title: "Beyond Visibility",
    subtitle:
      "Reconciling San Francisco's 2026 Point-in-Time Reductions with Longitudinal Housing Retention",
    description:
      "A descriptive synthesis of San Francisco's 2026 Point-in-Time results and competing explanations for visible street reductions. It does not contain person-level longitudinal housing-retention data or establish causal effects.",
    route: "/reports/2026-pit-demographic-divergence",
    pdf: "/reports/beyond-visibility-july-2026.pdf",
  },
] as const;

interface ArchiveEntry {
  number: string;
  series: string;
  date: string;
  status: string;
  title: string;
  subtitle: string;
  description: string;
  route: string;
  pdf: string | null;
}

// Newest first. Online editions (Weekly Evidence Briefs + December 2026 briefs) are rendered by /reports/$slug.
const REPORTS: ArchiveEntry[] = [
  ...[...ALL_ONLINE_REPORTS].reverse().map((report) => ({
    number: report.number,
    series: report.series,
    date: report.displayDate,
    status: report.status,
    title: report.title,
    subtitle: report.subtitle,
    description: report.summary,
    route: `/reports/${report.slug}`,
    pdf: null,
  })),
  ...[...ORIGINAL_REPORTS].reverse(),
];

function ReportsArchivePage() {
  return (
    <>
      <PageHeader
        eyebrow="Bay Evidence"
        title="Research Reports"
        lede="Published research on housing insecurity and homelessness, with sources, methods, and online or downloadable editions."
      />

      <main className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <section aria-labelledby="published-reports-title">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="small-caps text-xs text-[var(--stone-olive-dark)]">2026</div>
              <h2 id="published-reports-title" className="mt-2 font-serif text-4xl">
                Report archive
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
                    {report.date} · {report.status}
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
                  {report.pdf ? (
                    <a
                      href={report.pdf}
                      download
                      className="border border-primary px-4 py-2 text-center text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Download PDF
                    </a>
                  ) : (
                    <span className="border border-border px-4 py-2 text-center text-xs text-muted-foreground">
                      Web &amp; print edition
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-5 border-t border-border pt-8 md:grid-cols-2 lg:grid-cols-4">
          <ArchiveLink
            to="/source-landscape"
            title="Source directory"
            text="Review the principal national, California, research, advocacy, legal, service, and journalism sources by evidentiary role."
          />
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
            title="Public spending"
            text="Funding allocations, contracts, and expenditure records."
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
