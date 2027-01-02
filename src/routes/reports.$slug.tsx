import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CitedText } from "@/components/cited-text";
import { getOnlineReport } from "@/lib/reports/weekly-syntheses";
import type {
  ClaimLabel,
  EvidenceReport,
  ReportTable,
  SourceClass,
  WeeklyVisualSpec,
} from "@/lib/reports/types";
import { NewsletterSignupCard } from "@/components/newsletter-signup";

const SITE = "https://bayevidence.com";

export const Route = createFileRoute("/reports/$slug")({
  loader: ({ params }) => {
    const report = getOnlineReport(params.slug);
    if (!report) throw notFound();
    return { report };
  },
  head: ({ loaderData }) => {
    const report = loaderData?.report;
    if (!report) return { meta: [{ title: "Report · Bay Evidence" }] };
    const url = `${SITE}/reports/${report.slug}`;
    return {
      meta: [
        { title: `${report.title} · Bay Evidence` },
        { name: "description", content: report.summary },
        { name: "citation_title", content: report.title },
        { name: "citation_author", content: "Bay Evidence" },
        { name: "citation_publication_date", content: report.publishedDate.replaceAll("-", "/") },
        { property: "og:title", content: report.title },
        { property: "og:description", content: report.subtitle },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        {
          property: "og:image",
          content: report.chart ? `${SITE}${report.chart.src}` : `${SITE}/og-bay-evidence.svg`,
        },
      ],
    };
  },
  component: EvidenceReportPage,
});

const LABEL_STYLES: Record<ClaimLabel, string> = {
  VERIFIED:
    "border-emerald-700 text-emerald-800 dark:border-emerald-400 dark:text-emerald-300 print:!border-[#1c1916] print:!text-[#1c1916]",
  "DOCUMENTED CLAIM":
    "border-sky-700 text-sky-800 dark:border-sky-400 dark:text-sky-300 print:!border-[#1c1916] print:!text-[#1c1916]",
  "PARTIALLY VERIFIED":
    "border-amber-700 text-amber-800 dark:border-amber-400 dark:text-amber-300 print:!border-[#1c1916] print:!text-[#1c1916]",
  DISPUTED:
    "border-orange-700 text-orange-800 dark:border-orange-400 dark:text-orange-300 print:!border-[#1c1916] print:!text-[#1c1916]",
  UNVERIFIED:
    "border-stone-500 text-stone-700 dark:border-stone-400 dark:text-stone-300 print:!border-[#1c1916] print:!text-[#1c1916]",
  OUTDATED:
    "border-stone-500 text-stone-700 dark:border-stone-400 dark:text-stone-300 print:!border-[#1c1916] print:!text-[#1c1916]",
  SUPERSEDED:
    "border-stone-500 text-stone-700 dark:border-stone-400 dark:text-stone-300 print:!border-[#1c1916] print:!text-[#1c1916]",
};

const SOURCE_CLASS_ORDER: SourceClass[] = [
  "OFFICIAL EVIDENCE",
  "LEGAL",
  "ACADEMIC RESEARCH",
  "JOURNALISM",
];

function EvidenceReportPage() {
  const { report } = Route.useLoaderData();
  const sourceGroups = SOURCE_CLASS_ORDER.map((sourceClass) => ({
    sourceClass,
    sources: report.sources.filter((source) => source.sourceClass === sourceClass),
  })).filter((group) => group.sources.length > 0);

  return (
    <main>
      <div className="mx-auto max-w-7xl px-6 pt-6">
        <Link
          to="/reports"
          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--stone-olive-dark)] hover:underline"
        >
          ← Back to all reports
        </Link>
      </div>

      <section className="border-b border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <Link to="/reports" className="hover:text-foreground hover:underline">
              Research Reports
            </Link>
            <span>·</span>
            <span>
              {report.series} No. {Number(report.number)}
            </span>
            <span>·</span>
            <span>{report.displayDate}</span>
            <span>·</span>
            <span>{report.geography}</span>
          </div>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_19rem] lg:items-end">
            <div>
              <div className="stone-section-kicker">Bay Evidence {report.series.toLowerCase()}</div>
              <h1 className="mt-5 max-w-5xl font-serif text-4xl leading-[1.02] tracking-[-0.03em] md:text-6xl">
                {report.title}
              </h1>
              <p className="mt-6 max-w-4xl font-serif text-xl italic leading-relaxed text-muted-foreground md:text-2xl">
                {report.subtitle}
              </p>
              <p className="mt-5 max-w-3xl border-l-2 border-brick pl-4 text-sm leading-relaxed text-foreground/85">
                <strong>Evidence status · reviewed {report.reviewedDate}:</strong> {report.status}
              </p>
            </div>
            <aside className="border-t-2 border-[var(--stone-ink)] pt-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Publication
              </div>
              <p className="mt-2 font-serif text-lg leading-relaxed">Bay Evidence</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Bay Evidence reporting desk · {report.displayDate}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {report.method === "authored"
                  ? "Numbered links open the news report or public record behind each statement."
                  : "Every figure links to a primary record in the source list."}{" "}
                Bay Evidence calculations are marked as analysis. Formatted for web and letter-size
                print/PDF export.
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="mt-4 w-full border border-primary px-3 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Print / Save as PDF
              </button>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 md:py-12">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {report.keyFigures.map((figure) => (
            <article
              key={figure.label}
              className="border-t-2 border-[var(--stone-ink)] bg-background p-5"
            >
              <div className="font-serif text-4xl text-[var(--stone-olive-dark)]">
                {figure.value}
              </div>
              <h2 className="mt-3 font-serif text-lg leading-tight">{figure.label}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                <CitedText text={figure.note} report={report} />
              </p>
            </article>
          ))}
        </div>
      </section>

      {report.chart ? (
        <section className="mx-auto max-w-7xl px-6 pb-10">
          <figure className="mx-auto max-w-5xl border border-border bg-white p-3 md:p-5">
            <img
              src={report.chart.src}
              alt={report.chart.alt}
              width={report.chart.width}
              height={report.chart.height}
              className="h-auto w-full"
              loading="eager"
              decoding="async"
            />
            <figcaption className="mt-3 flex flex-col gap-1 text-stone-700 md:flex-row md:items-baseline md:justify-between md:gap-6">
              <span className="text-sm leading-relaxed">{report.chart.caption}</span>
              <span className="font-mono text-[9px] uppercase tracking-[.14em] text-stone-500">
                {report.chart.credit}
              </span>
            </figcaption>
          </figure>
        </section>
      ) : report.weeklyVisual ? (
        <section className="mx-auto max-w-7xl px-6 pb-10">
          <WeeklySynthesisFigure spec={report.weeklyVisual} />
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <aside>
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Findings</div>
          </aside>
          <div className="max-w-3xl space-y-10">
            {report.sections.map((section) => (
              <article key={section.heading}>
                <h2 className="font-serif text-3xl leading-tight">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="mt-4 text-base leading-relaxed text-foreground/85"
                  >
                    <CitedText text={paragraph} report={report} />
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {report.table ? (
        <section className="border-y border-border bg-[var(--stone-paper-light)]">
          <div className="mx-auto max-w-7xl px-6 py-10 md:py-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="stone-section-kicker">Data table</div>
              <button
                type="button"
                onClick={() => downloadReportTableCsv(report.slug, report.table!)}
                className="border border-primary px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Download table (CSV) ↓
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[32rem] border-collapse text-sm">
                <caption className="mb-3 text-left font-serif text-2xl">
                  {report.table.caption}
                </caption>
                <thead>
                  <tr>
                    {report.table.columns.map((column) => (
                      <th
                        key={column}
                        scope="col"
                        className="border-b-2 border-[var(--stone-ink)] px-3 py-2 text-left font-mono text-[10px] uppercase tracking-wider"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {report.table.rows.map((row) => (
                    <tr key={row.join("|")} className="border-b border-border">
                      {row.map((cell, index) => (
                        <td
                          key={`${index}-${cell}`}
                          className={`px-3 py-2 ${index === 0 ? "font-semibold" : "tabular-nums"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {report.table.note ? (
              <p className="mt-3 max-w-4xl text-xs leading-relaxed text-muted-foreground">
                {report.table.note}
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="stone-section-kicker">Claim ledger</div>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl">
          What is established, and what is not
        </h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {report.claims.map((claim) => (
            <article key={claim.claim} className="grid gap-3 py-5 md:grid-cols-[12rem_1fr]">
              <div>
                <span
                  className={`inline-block border px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${LABEL_STYLES[claim.label]}`}
                >
                  {claim.label}
                </span>
              </div>
              <div>
                <p className="font-serif text-lg leading-snug">{claim.claim}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  <CitedText text={claim.basis} report={report} />
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2">
          <div>
            <div className="stone-section-kicker">Limits of the evidence</div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
              {report.limits.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="stone-section-kicker">Open questions</div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
              {report.openQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="stone-section-kicker">Classified bibliography</div>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl">Source record</h2>
        {sourceGroups.map((group) => (
          <div key={group.sourceClass} className="mt-6">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-[var(--stone-olive-dark)]">
              {group.sourceClass}
            </h3>
            <div className="mt-2 divide-y divide-border border-y border-border">
              {group.sources.map((source) => (
                <a
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid gap-1 py-4 hover:text-[var(--stone-olive-dark)] md:grid-cols-[1fr_auto] md:gap-4"
                >
                  <span>
                    <span className="font-semibold">
                      {report.method === "authored"
                        ? `[${report.sources.indexOf(source) + 1}] `
                        : ""}
                      {source.title}
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {source.publisher} · {source.date}
                      {source.note ? ` · ${source.note}` : ""}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Open source ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-10 grid gap-6 border-t-2 border-[var(--stone-ink)] pt-6 md:grid-cols-2">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Related on Bay Evidence
            </div>
            <ul className="mt-2 space-y-1 text-sm">
              {report.related.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="underline decoration-[var(--stone-olive-dark)] underline-offset-2 hover:text-[var(--stone-olive-dark)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Registry records
            </div>
            <ul className="mt-2 space-y-1 font-mono text-[11px] text-muted-foreground">
              {report.registryIds.map((id) => (
                <li key={id}>{id}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <ReportCitationPanel report={report} />
        </div>

        <div className="mt-12 print:hidden">
          <NewsletterSignupCard sourcePath={`/reports/${report.slug}`} />
        </div>
      </section>
    </main>
  );
}

function downloadBlobFile(filename: string, mime: string, content: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function downloadReportTableCsv(slug: string, table: ReportTable) {
  const escCsv = (val: string) => `"${String(val).replaceAll('"', '""')}"`;
  const lines = [
    table.columns.map(escCsv).join(","),
    ...table.rows.map((r) => r.map(escCsv).join(",")),
  ];
  downloadBlobFile(`${slug}-table.csv`, "text/csv;charset=utf-8", `\uFEFF${lines.join("\n")}\n`);
}

function ReportCitationPanel({ report }: { report: EvidenceReport }) {
  const [format, setFormat] = useState<"apa" | "chicago" | "bibtex" | "ris">("apa");
  const [copied, setCopied] = useState(false);

  const year = report.publishedDate.slice(0, 4);
  const url = `${SITE}/reports/${report.slug}`;
  const key = `bayevidence${year}_${report.slug.replace(/[^a-z0-9]+/gi, "_").slice(0, 28)}`;

  const citations: Record<"apa" | "chicago" | "bibtex" | "ris", string> = {
    apa: `Bay Evidence. (${year}). ${report.title} (${report.series} No. ${Number(report.number)}). Bay Evidence. ${url}`,
    chicago: `Bay Evidence. "${report.title}." ${report.series} No. ${Number(report.number)}. West Oakland, CA: Bay Evidence, ${report.displayDate}. ${url}.`,
    bibtex: `@techreport{${key},\n  author = {{Bay Evidence}},\n  title = {${report.title}},\n  institution = {Bay Evidence},\n  type = {${report.series}},\n  number = {${Number(report.number)}},\n  year = {${year}},\n  address = {West Oakland, California},\n  url = {${url}}\n}`,
    ris: `TY  - RPRT\nAU  - Bay Evidence\nTI  - ${report.title}\nT2  - Bay Evidence ${report.series}\nIS  - ${Number(report.number)}\nPY  - ${year}\nDA  - ${report.publishedDate.replaceAll("-", "/")}\nCY  - West Oakland, CA\nPB  - Bay Evidence\nUR  - ${url}\nER  - `,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citations[format]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="cite-report-heading"
      className="break-inside-avoid border border-border bg-[var(--stone-paper-light)] p-5 md:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="stone-section-kicker">Academic &amp; policy citation</div>
          <h3 id="cite-report-heading" className="mt-1 font-serif text-2xl">
            Cite this report
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-wider">
          {(["apa", "chicago", "bibtex", "ris"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setFormat(fmt)}
              className={`border px-2.5 py-1 ${
                format === fmt
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background hover:border-primary"
              }`}
            >
              {fmt === "apa" ? "APA 7th" : fmt === "chicago" ? "Chicago" : fmt.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <pre className="mt-4 overflow-x-auto border border-border bg-background p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap">
        {citations[format]}
      </pre>

      <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-wider">
        <button
          type="button"
          onClick={handleCopy}
          className="border border-primary bg-primary px-3 py-1.5 font-semibold text-primary-foreground hover:opacity-90"
        >
          {copied ? "Copied ✓" : "Copy citation"}
        </button>
        <button
          type="button"
          onClick={() =>
            downloadBlobFile(
              `bay-evidence-${report.slug}.bib`,
              "application/x-bibtex;charset=utf-8",
              `${citations.bibtex}\n`,
            )
          }
          className="border border-border bg-background px-3 py-1.5 hover:border-primary"
        >
          Download .bib ↓
        </button>
        <button
          type="button"
          onClick={() =>
            downloadBlobFile(
              `bay-evidence-${report.slug}.ris`,
              "application/x-research-info-systems;charset=utf-8",
              `${citations.ris}\n`,
            )
          }
          className="border border-border bg-background px-3 py-1.5 hover:border-primary"
        >
          Download .ris ↓
        </button>
      </div>
    </section>
  );
}

function WeeklySynthesisFigure({ spec }: { spec: WeeklyVisualSpec }) {
  const maxCounty = Math.max(1, ...spec.countyBars.map((b) => b.count));
  const maxDomain = Math.max(1, ...spec.domainBars.map((b) => b.count));
  const leadCountyCount = Math.max(
    ...spec.countyBars.filter((b) => b.label !== "Regional & State").map((b) => b.count),
  );

  return (
    <figure className="mx-auto max-w-5xl border border-border bg-white p-3 text-[#1d232b] md:p-5">
      <div className="border-b border-[#d9c7bd] pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-[#8a3d2c]">
            <span aria-hidden="true" className="inline-block h-[1px] w-4 bg-[#8a3d2c]" />
            Weekly Evidence Synthesis Figure · Three-County Monitor
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[.14em] text-[#7b8794]">
            {spec.weekWindowLabel}
          </span>
        </div>
        <h2 className="mt-1.5 font-serif text-2xl leading-snug !text-[#1d232b]">{spec.title}</h2>
        <p className="mt-0.5 text-xs text-[#52606d]">{spec.subtitle}</p>
      </div>

      <svg
        viewBox="0 0 920 320"
        role="img"
        aria-label={`${spec.title}: ${spec.subtitle}`}
        className="mt-4 h-auto w-full"
      >
        <rect x="0" y="0" width="920" height="320" fill="#ffffff" />

        {/* Left Panel: Jurisdictional Distribution */}
        <text
          x="12"
          y="22"
          fill="#1d232b"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
          letterSpacing="1.3"
        >
          A. RECORDS BY JURISDICTION
        </text>
        <line x1="12" y1="30" x2="436" y2="30" stroke="#d9c7bd" strokeWidth="1" />

        {spec.countyBars.map((bar, idx) => {
          const y = 52 + idx * 60;
          const barWidth = Math.max(4, Math.round((bar.count / maxCounty) * 210));
          const isRegional = bar.label === "Regional & State";
          const isLeadCore = !isRegional && bar.count === leadCountyCount && bar.count > 0;
          const barFill = isRegional ? "#d9c7bd" : isLeadCore ? "#8a3d2c" : "#1d232b";
          return (
            <g key={bar.label}>
              <text
                x="12"
                y={y + 15}
                fill="#1d232b"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {bar.label}
              </text>
              <rect x="168" y={y} width="215" height="22" fill="#f4efe6" />
              <rect x="168" y={y} width={barWidth} height="22" fill={barFill} />
              <text
                x="392"
                y={y + 15}
                fill="#1d232b"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {bar.count} ({bar.sharePct}%)
              </text>
            </g>
          );
        })}

        {/* Divider */}
        <line x1="460" y1="10" x2="460" y2="304" stroke="#ebe4d8" strokeWidth="1.5" />

        {/* Right Panel: Policy & System Domain Distribution */}
        <text
          x="484"
          y="22"
          fill="#1d232b"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
          letterSpacing="1.3"
        >
          B. RECORDS BY SYSTEM &amp; POLICY DOMAIN
        </text>
        <line x1="484" y1="30" x2="908" y2="30" stroke="#d9c7bd" strokeWidth="1" />

        {spec.domainBars.map((bar, idx) => {
          const y = 48 + idx * 43;
          const barWidth = Math.max(4, Math.round((bar.count / maxDomain) * 150));
          const domainFill = idx === 0 ? "#8a3d2c" : idx === 1 ? "#1d232b" : "#3e4c59";
          return (
            <g key={bar.label}>
              <text
                x="484"
                y={y + 14}
                fill="#1d232b"
                fontSize="12"
                fontWeight="500"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {bar.label.length > 30 ? `${bar.label.slice(0, 29)}…` : bar.label}
              </text>
              <rect x="698" y={y} width="154" height="19" fill="#f4efe6" />
              <rect x="698" y={y} width={barWidth} height="19" fill={domainFill} />
              <text
                x="860"
                y={y + 14}
                fill="#1d232b"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {bar.count} ({bar.sharePct}%)
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className="mt-3 flex flex-col gap-1 text-stone-700 md:flex-row md:items-baseline md:justify-between md:gap-6">
        <span className="text-sm leading-relaxed">{spec.caption}</span>
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[.14em] text-stone-500">
          {spec.credit}
        </span>
      </figcaption>
    </figure>
  );
}
