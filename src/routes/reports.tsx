import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Research Reports · Bay Evidence" },
      {
        name: "description",
        content:
          "Research reports published by the Citizens Transparency Institute of the California San Francisco Bay Area through Bay Evidence.",
      },
    ],
  }),
  component: ReportsArchivePage,
});

const REPORTS = [
  {
    number: "01",
    date: "July 2026",
    title: "California at the Edge of the American Housing Crisis",
    subtitle:
      "A Literature Review of Poverty, Housing Insecurity, and Homelessness in the United States",
    description:
      "A national synthesis using California as a microcosm and magnifier of the American homelessness crisis, with an audited bibliography and a California-informed policy framework.",
    route: "/reports/california-at-edge-of-the-american-housing-crisis",
    pdf: "/reports/california-poverty-homelessness-literature-review-2026.pdf",
  },
] as const;

function ReportsArchivePage() {
  return (
    <>
      <PageHeader
        eyebrow="Citizens Transparency Institute · Publication series"
        title="Research Reports"
        lede="Long-form public-interest research designed to reduce the distance between a difficult civic question and a defensible answer. Each report preserves source provenance, methodology, bibliographic integrity, and durable public access."
      />

      <main className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <section className="mb-10 grid gap-6 border-y border-border py-6 md:grid-cols-[1fr_18rem] md:items-start">
          <div>
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Publication standard</div>
            <p className="mt-3 max-w-3xl font-serif text-xl leading-relaxed text-foreground/90">
              Reports in this series distinguish description from causation, prevalence from explanation, intervention activity from durable outcomes, and verified citations from provisional leads.
            </p>
          </div>
          <div className="text-sm leading-relaxed text-muted-foreground">
            <div className="font-mono text-[10px] uppercase tracking-wider text-foreground">Institutional credit</div>
            <p className="mt-2">Citizens Transparency Institute of the California San Francisco Bay Area</p>
          </div>
        </section>

        <section aria-labelledby="published-reports-title">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Series catalogue</div>
              <h2 id="published-reports-title" className="mt-2 font-serif text-4xl">Published reports</h2>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Volume I · 2026</div>
          </div>

          <div className="divide-y divide-border">
            {REPORTS.map((report) => (
              <article key={report.number} className="grid gap-6 py-8 md:grid-cols-[6rem_1fr_12rem] md:items-start">
                <div>
                  <div className="font-serif text-5xl leading-none text-[var(--stone-olive-dark)]">{report.number}</div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Report</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{report.date}</div>
                  <h3 className="mt-2 max-w-3xl font-serif text-3xl leading-tight">{report.title}</h3>
                  <p className="mt-2 max-w-3xl font-serif text-lg italic leading-relaxed text-muted-foreground">{report.subtitle}</p>
                  <p className="mt-5 max-w-3xl text-sm leading-relaxed text-foreground/80">{report.description}</p>
                </div>
                <div className="flex flex-col gap-3 md:items-stretch">
                  <Link
                    to={report.route}
                    className="border border-primary bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                  >
                    Read report page
                  </Link>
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

        <section className="mt-14 border-t border-border pt-8">
          <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Research infrastructure</div>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            <ArchiveLink to="/corpus" title="Research Corpus" text="Read the wider 2016–2026 evidence synthesis and competing explanatory models." />
            <ArchiveLink to="/methodology" title="Methodology" text="Review evidence tiers, interpretive rules, data cautions, and source-handling standards." />
            <ArchiveLink to="/documents" title="Document Room" text="Inspect primary reports, audits, count materials, and public records as evidence objects." />
          </div>
        </section>
      </main>
    </>
  );
}

function ArchiveLink({ to, title, text }: { to: string; title: string; text: string }) {
  return (
    <article className="border-t-2 border-[var(--stone-ink)] pt-4">
      <Link to={to} className="font-serif text-2xl hover:text-[var(--stone-olive-dark)] hover:underline">
        {title}
      </Link>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </article>
  );
}
