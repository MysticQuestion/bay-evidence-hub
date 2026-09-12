import { createFileRoute, Link } from "@tanstack/react-router";

const PDF_URL = "/reports/california-poverty-homelessness-literature-review-2026.pdf";
const REPORT_URL =
  "https://bayevidence.com/reports/california-at-edge-of-the-american-housing-crisis";
const AUTHOR = "Eric-Michael Wilson II";
const INSTITUTION = "Bay Evidence · Citizens Transparency Institute";
const REPORT_VERSION = "Version 1.1 · August 10, 2026";

export const Route = createFileRoute("/reports/california-at-edge-of-the-american-housing-crisis")({
  head: () => ({
    meta: [
      { title: "California at the Edge of the American Housing Crisis · Bay Evidence" },
      {
        name: "description",
        content:
          "A 2026 literature review of poverty, housing insecurity, and homelessness in the United States, with California as a microcosm and magnifier.",
      },
      { name: "citation_title", content: "California at the Edge of the American Housing Crisis" },
      { name: "citation_author", content: AUTHOR },
      { name: "citation_publication_date", content: "2026/07" },
      { name: "citation_pdf_url", content: `https://bayevidence.com${PDF_URL}` },
      { property: "og:title", content: "California at the Edge of the American Housing Crisis" },
      {
        property: "og:description",
        content: "Research Report No. 1 from Bay Evidence and Citizens Transparency Institute.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: REPORT_URL },
    ],
  }),
  component: ReportPage,
});

const FINDINGS = [
  {
    title: "Housing scarcity structures geographic risk.",
    text: "Rent levels, vacancy rates, and the availability of low-cost housing help explain why homelessness rates differ sharply across communities.",
  },
  {
    title: "Poverty alone does not explain place-to-place variation.",
    text: "Income instability, eviction, violence, disability, institutional exits, and family-network exhaustion shape who is exposed within high-risk housing markets.",
  },
  {
    title:
      "Behavioral health is consequential but not a substitute explanation for housing markets.",
    text: "Mental illness and substance use can increase vulnerability and duration, while homelessness itself worsens health and obstructs treatment continuity.",
  },
  {
    title: "Interventions work best when matched to mechanism and need.",
    text: "Prevention, rental assistance, rapid re-housing, supportive housing, health care, and shelter solve different problems and should be evaluated accordingly.",
  },
  {
    title: "Accountability requires durable outcomes, not activity counts.",
    text: "Programs should be evaluated on prevention, housing exits, duration, returns to homelessness, safety, health, and cost per durable result.",
  },
] as const;

const CAUSAL_LEVELS = [
  ["Macro", "Housing costs, vacancy, low-cost supply, regional inequality"],
  ["Household", "Income loss, eviction, violence, disability, relationship loss"],
  ["Institutional", "Discharge, benefit interruption, access barriers, service coordination"],
  ["Governance", "Funding design, data quality, contracting, outcome measurement"],
] as const;

const POLICY_FLOW = [
  [
    "1",
    "Reduce inflow",
    "Affordable housing, rental assistance, eviction prevention, income stabilization, discharge planning.",
  ],
  [
    "2",
    "Increase exits",
    "Units, subsidies, landlord participation, documentation help, search assistance, service coordination.",
  ],
  [
    "3",
    "Reduce duration and harm",
    "Safe shelter, health care, behavioral health care, hygiene, legal support, transportation.",
  ],
  [
    "4",
    "Prevent returns",
    "Housing retention, benefit continuity, service access, affordability, and long-term outcome tracking.",
  ],
] as const;

function ReportPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Report",
    name: "California at the Edge of the American Housing Crisis",
    alternateName:
      "A Literature Review of Poverty, Housing Insecurity, and Homelessness in the United States",
    datePublished: "2026-07",
    dateModified: "2026-08-10",
    author: { "@type": "Person", name: AUTHOR },
    publisher: { "@type": "Organization", name: "Bay Evidence" },
    url: REPORT_URL,
    encoding: {
      "@type": "MediaObject",
      contentUrl: `https://bayevidence.com${PDF_URL}`,
      encodingFormat: "application/pdf",
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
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
            <span>Report No. 1</span>
            <span>·</span>
            <span>July 2026</span>
            <span>·</span>
            <span>{REPORT_VERSION}</span>
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_19rem] lg:items-end">
            <div>
              <div className="stone-section-kicker">Bay Evidence research publication</div>
              <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[0.98] tracking-[-0.035em] md:text-7xl">
                California at the Edge of the American Housing Crisis
              </h1>
              <p className="mt-6 max-w-4xl font-serif text-2xl italic leading-relaxed text-muted-foreground">
                A Literature Review of Poverty, Housing Insecurity, and Homelessness in the United
                States
              </p>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
                California is treated here not as a detached exception, but as a concentrated
                national case in which housing scarcity, poverty, racial inequality, institutional
                failure, health, and divided governance can be studied at scale.
              </p>
            </div>

            <aside className="border-t-2 border-[var(--stone-ink)] pt-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Author
              </div>
              <p className="mt-2 font-serif text-xl leading-relaxed">{AUTHOR}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{INSTITUTION}</p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {REPORT_VERSION}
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
                <Link
                  to="/corrections"
                  className="text-center text-xs font-semibold text-brick hover:underline"
                >
                  Version and correction record →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <aside>
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Report argument</div>
          </aside>
          <div>
            <p className="max-w-4xl font-serif text-3xl leading-[1.22] md:text-4xl">
              American homelessness is best understood as a systems failure centered on housing
              access but mediated by poverty, institutions, health, race, family networks, and
              governance.
            </p>
            <p className="mt-6 max-w-4xl text-base leading-relaxed text-foreground/80">
              The report distinguishes structural conditions that help explain geographic variation
              from household and individual vulnerabilities that shape exposure, duration, and
              service need. California supplies the clearest national stress test because nearly
              every causal mechanism and policy tension is present at scale.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="stone-section-kicker">Numbers at a glance</div>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            Scale, concentration, and accountability
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Metric
              value="771,480"
              label="United States, 2024 PIT count"
              note="People counted as experiencing homelessness on a single night."
            />
            <Metric
              value="187,084"
              label="California, 2024 PIT count"
              note="California's statewide count in the 2024 federal snapshot."
            />
            <Metric
              value="181,934"
              label="California, 2025 PIT count"
              note="A decline from 2024, while the state still accounted for roughly one-quarter of national homelessness."
            />
          </div>

          <figure className="mt-10 border-t border-border pt-7">
            <figcaption className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="font-serif text-2xl">California PIT count change</div>
                <p className="mt-1 text-sm text-muted-foreground">
                  A 5,150-person decline from 2024 to 2025, approximately 2.8 percent.
                </p>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Source: HUD AHAR Part 1, as synthesized in Report No. 1
              </div>
            </figcaption>
            <div
              className="space-y-5"
              role="img"
              aria-label="Bar comparison showing California PIT count declining from 187084 in 2024 to 181934 in 2025"
            >
              <Bar label="2024" value="187,084" width="100%" />
              <Bar label="2025" value="181,934" width="97.2%" />
            </div>
          </figure>

          <figure className="mt-12 border-t border-border pt-7">
            <figcaption>
              <div className="font-serif text-2xl">California State Auditor program review</div>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                Of five programs reviewed in the 2024 audit, two appeared cost-effective and three
                could not be fully assessed because outcome data were insufficient.
              </p>
            </figcaption>
            <div
              className="mt-6 grid grid-cols-5 gap-2"
              role="img"
              aria-label="Five program blocks: two assessed as likely cost-effective and three not fully assessable due to insufficient outcome data"
            >
              {[
                "Likely cost-effective",
                "Likely cost-effective",
                "Insufficient data",
                "Insufficient data",
                "Insufficient data",
              ].map((label, index) => (
                <div
                  key={`${label}-${index}`}
                  className={`min-h-28 border p-3 ${index < 2 ? "border-[var(--stone-olive-dark)] bg-[var(--stone-olive-soft)]" : "border-border bg-background"}`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Program {index + 1}
                  </div>
                  <div className="mt-3 text-xs font-semibold leading-snug">{label}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Source: California State Auditor, Report 2023-102.1 (2024)
            </p>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <aside>
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
              Executive findings
            </div>
          </aside>
          <div className="divide-y divide-border border-y border-border">
            {FINDINGS.map((finding, index) => (
              <article key={finding.title} className="grid gap-3 py-6 md:grid-cols-[3.5rem_1fr]">
                <div className="font-serif text-3xl text-[var(--stone-olive-dark)]">
                  0{index + 1}
                </div>
                <div>
                  <h2 className="font-serif text-2xl leading-tight">{finding.title}</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {finding.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="stone-section-kicker">Causal model</div>
          <h2 className="mt-3 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
            Different levels of causation answer different questions.
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-relaxed text-foreground/80">
            The review rejects single-cause narratives. Housing conditions help explain why some
            places have far higher homelessness rates. Household vulnerabilities, institutional
            transitions, and governance quality help explain who enters homelessness, who remains
            homeless, and whether public systems can produce durable exits.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {CAUSAL_LEVELS.map(([level, text], index) => (
              <article
                key={level}
                className="border-t-2 border-[var(--stone-ink)] bg-background p-5"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Level {index + 1}
                </div>
                <h3 className="mt-3 font-serif text-2xl">{level}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="stone-section-kicker">California-informed policy framework</div>
        <h2 className="mt-3 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
          Manage flows, not only visible stock.
        </h2>
        <p className="mt-5 max-w-4xl text-base leading-relaxed text-foreground/80">
          A credible strategy must simultaneously reduce entries into homelessness, increase exits
          to durable housing, reduce the duration and harm of homelessness, and prevent returns.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {POLICY_FLOW.map(([number, title, text]) => (
            <article key={number} className="border border-border p-5">
              <div className="font-serif text-5xl leading-none text-[var(--stone-olive-dark)]">
                {number}
              </div>
              <h3 className="mt-4 font-serif text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
            <aside>
              <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
                Bibliographic verification
              </div>
            </aside>
            <div>
              <h2 className="font-serif text-4xl">
                Citation verification is a prepublication control.
              </h2>
              <p className="mt-5 max-w-4xl text-base leading-relaxed text-foreground/80">
                Citations used in Bay Evidence research are checked against stable publisher,
                journal, court, agency, or institutional records before publication. Candidate
                citations that cannot be verified as written are excluded from the authoritative
                bibliography and are not used to support claims. Version 1.1 removed an editorial
                bibliography-audit appendix from the public report and moved the standing
                verification rule into the publication methodology.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/methodology"
                  className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  Review methodology
                </Link>
                <Link
                  to="/corrections"
                  className="border border-primary px-4 py-2 text-sm font-semibold text-primary"
                >
                  Read the correction record
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <aside>
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
              Cite this report
            </div>
          </aside>
          <div className="space-y-6">
            <CitationBlock
              label="APA-style citation"
              text={`${AUTHOR}. (2026). California at the edge of the American housing crisis: A literature review of poverty, housing insecurity, and homelessness in the United States. Bay Evidence / Citizens Transparency Institute.`}
            />
            <CitationBlock
              label="Chicago-style citation"
              text={`${AUTHOR}. California at the Edge of the American Housing Crisis: A Literature Review of Poverty, Housing Insecurity, and Homelessness in the United States. Research Report No. 1. Bay Evidence / Citizens Transparency Institute, July 2026. Version 1.1, August 10, 2026.`}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="stone-section-kicker">Continue the evidence path</div>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <RelatedLink
              to="/reports"
              title="Research Reports"
              text="Browse the permanent CTI publication archive."
            />
            <RelatedLink
              to="/corpus"
              title="Research Corpus"
              text="Read the wider Bay Area research synthesis."
            />
            <RelatedLink
              to="/follow-the-money"
              title="Follow the Money"
              text="Trace funding from appropriation to durable result."
            />
            <RelatedLink
              to="/documents"
              title="Document Room"
              text="Inspect primary reports, audits, and public records."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function Metric({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <article className="border-t-2 border-[var(--stone-ink)] pt-4">
      <div className="font-serif text-5xl tracking-[-0.04em]">{value}</div>
      <div className="mt-3 text-sm font-semibold">{label}</div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{note}</p>
    </article>
  );
}

function Bar({ label, value, width }: { label: string; value: string; width: string }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold">{label}</span>
        <span className="font-mono text-xs">{value}</span>
      </div>
      <div className="h-7 border border-border bg-background">
        <div className="h-full bg-[var(--stone-olive-dark)]" style={{ width }} />
      </div>
    </div>
  );
}

function CitationBlock({ label, text }: { label: string; text: string }) {
  return (
    <article className="border-t-2 border-[var(--stone-ink)] pt-4">
      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <p className="mt-3 max-w-4xl font-serif text-lg leading-relaxed">{text}</p>
    </article>
  );
}

function RelatedLink({ to, title, text }: { to: string; title: string; text: string }) {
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
