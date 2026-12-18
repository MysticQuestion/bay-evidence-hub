import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";
import { NEWS_ARCHIVE_LISTED } from "@/lib/news-archive";
import { DECEMBER_2026_REPORTS } from "@/lib/reports/december-2026-reports";
import { SPEND_ROWS } from "@/lib/data/spending";
import { PUBLIC_FLYERS_AND_GUIDES } from "@/lib/publications-hub";
import {
  MASTHEAD_LEADER,
  GOVERNANCE_POLICIES,
  GRANT_BUDGET_REVENUE,
  GRANT_BUDGET_EXPENSES,
  MODULAR_GRANT_TIERS,
  REPORTING_CALENDAR_2026_27,
  CURATED_WORK_SAMPLES,
} from "@/lib/funding-policies";

export const Route = createFileRoute("/funding-readiness")({
  head: () => ({
    meta: [
      { title: "For Funders & Grant Readiness · Bay Evidence" },
      {
        name: "description",
        content:
          "Institutional due-diligence portal for grantmakers and fiscal sponsors: named masthead, on-site editorial independence and donor disclosure policies, 2026–2027 budget and modular grant tiers, 12-month reporting calendar, and original work samples.",
      },
    ],
  }),
  component: FundingReadinessPage,
});

function FundingReadinessPage() {
  const totalReports = DECEMBER_2026_REPORTS.length + 2;

  return (
    <>
      <PageHeader
        eyebrow="For philanthropy, journalism funders & fiscal sponsors"
        title="Grant Readiness & Governance"
        lede="Bay Evidence is an independent Bay Area investigative research newsroom tracking housing insecurity, homelessness, displacement, public spending, and institutional performance from announcement to durable outcome."
      />

      <div className="mx-auto max-w-6xl space-y-16 px-6 py-10 md:py-14">
        <nav
          aria-label="Funder diligence sections"
          className="flex flex-wrap gap-2 border-y border-border py-4 font-mono text-[11px] uppercase tracking-wider"
        >
          <a href="#overview" className="border border-border px-3 py-1.5 hover:border-primary">
            01 · Mission & Track Record
          </a>
          <a href="#masthead" className="border border-border px-3 py-1.5 hover:border-primary">
            02 · Masthead & Eligibility
          </a>
          <a href="#budget" className="border border-border px-3 py-1.5 hover:border-primary">
            03 · Budget & Grant Tiers
          </a>
          <a href="#work-samples" className="border border-border px-3 py-1.5 hover:border-primary">
            04 · Work Samples
          </a>
          <a href="#calendar" className="border border-border px-3 py-1.5 hover:border-primary">
            05 · 12-Month Calendar
          </a>
          <a href="#policies" className="border border-border px-3 py-1.5 hover:border-primary">
            06 · Full Governance Policies
          </a>
        </nav>

        <section id="overview" className="scroll-mt-28 space-y-8">
          <div className="grid gap-8 md:grid-cols-3">
            <article className="border-t-2 border-[var(--stone-ink)] pt-4">
              <div className="small-caps text-xs text-brick">Regional civic gap</div>
              <h2 className="mt-2 font-serif text-2xl">The missing middle of accountability</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                Billions in state and local homelessness appropriations across the Bay Area fragment
                across county health departments, municipal budgets, and Continuum of Care dockets.
                Bay Evidence tests official announcements against adopted contracts, expenditure
                records, and longitudinal outcomes.
              </p>
            </article>
            <article className="border-t-2 border-[var(--stone-ink)] pt-4">
              <div className="small-caps text-xs text-brick">Public utility</div>
              <h2 className="mt-2 font-serif text-2xl">Investigative rigor + street-level tools</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                Alongside primary-record Follow-the-Money and Evidence Briefs, Bay Evidence produces
                zero-gate printable survival manuals, stampable outreach triage cards, and statutory
                CPRA/FOIA public-records tools for residents, clinics, libraries, and journalists.
              </p>
            </article>
            <article className="border-t-2 border-[var(--stone-ink)] pt-4">
              <div className="small-caps text-xs text-brick">Measurement integrity</div>
              <h2 className="mt-2 font-serif text-2xl">Zero invented metrics</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                No audience, distribution, or impact figure is claimed without an auditable record.
                Automated source discovery assists retrieval, while human editorial review governs
                every published finding and public correction.
              </p>
            </article>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">
              Verified live output · Inspectable on bayevidence.com today
            </div>
            <div className="mt-3 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
              {[
                [totalReports.toString(), "Published reports & briefs", "/reports"],
                [NEWS_ARCHIVE_LISTED.length.toString(), "Reviewed newsroom records", "/news"],
                [PUBLIC_CORPUS_RECORD_COUNT.toString(), "Audited corpus sources", "/library"],
                [SPEND_ROWS.length.toString(), "Program spending lines", "/follow-the-money"],
                [PUBLIC_FLYERS_AND_GUIDES.length.toString(), "Print flyers & 76-p. field guide", "/flyers"],
              ].map(([count, label, to]) => (
                <Link key={label} to={to} className="bg-background p-5 hover:bg-muted/30">
                  <div className="font-serif text-4xl">{count}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{label} →</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section
          id="masthead"
          className="scroll-mt-28 grid gap-8 border-y border-border py-10 md:grid-cols-2"
        >
          <div>
            <div className="small-caps text-xs text-brick">Masthead & editorial accountability</div>
            <h2 className="mt-2 font-serif text-3xl">{MASTHEAD_LEADER.name}</h2>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {MASTHEAD_LEADER.role} · {MASTHEAD_LEADER.location}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85">{MASTHEAD_LEADER.bio}</p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              <strong>Conflict-of-interest statement:</strong> {MASTHEAD_LEADER.conflictDisclosure}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${MASTHEAD_LEADER.email}?subject=Grant%20%2F%20Fiscal%20Sponsorship%20Inquiry%20%E2%80%94%20Bay%20Evidence`}
                className="border border-primary bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                Contact Funder Desk ({MASTHEAD_LEADER.email})
              </a>
              <a
                href="/documents/bay-evidence-governance-and-funding-packet-2026.pdf"
                download
                className="border border-border px-4 py-2.5 text-sm font-semibold hover:border-primary"
              >
                Download Policy Packet (PDF) ↓
              </a>
              <a
                href="https://github.com/MysticQuestion/bay-evidence-hub/tree/main/docs/funding"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border px-4 py-2.5 text-sm font-semibold hover:border-primary"
              >
                Public Git Provenance ↗
              </a>
            </div>
          </div>

          <div className="border border-border bg-card p-6">
            <div className="small-caps text-xs text-brick">
              Legal entity & fiscal-sponsorship readiness
            </div>
            <h3 className="mt-2 font-serif text-2xl">How foundations & partners can fund the work</h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
              <p>
                <strong>Current structure:</strong> Bay Evidence is published by{" "}
                <strong>Pure Street™</strong> (West Oakland, California), which also incubates the{" "}
                <strong>Citizens Transparency Institute</strong> civic-accountability project. Bay
                Evidence does not currently hold independent 501(c)(3) status and does not represent
                direct contributions as tax-deductible charitable donations.
              </p>
              <p>
                <strong>1. Project-Restricted Journalism Grants & Fellowships:</strong> Immediately
                eligible for investigative reporting grants, journalism fellowships, research
                commissions, and foundation expenditure-responsibility project awards supporting
                non-charitable independent newsrooms.
              </p>
              <p>
                <strong>2. 501(c)(3) Fiscal Sponsorship Onboarding Ready:</strong> Bay Evidence’s
                charter policies (editorial firewall, ≥$5,000 donor disclosure, conflict recusal,
                public corrections, and separated project accounting) are structured for turnkey
                onboarding with a 501(c)(3) journalism or civic fiscal sponsor. Program officers
                requiring a 501(c)(3) payee—or prospective fiscal sponsors—are invited to reach out
                directly to coordinate sponsorship placement.
              </p>
            </div>
          </div>
        </section>

        <section id="budget" className="scroll-mt-28 space-y-8">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-brick">Financial plan · 2026–2027</div>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">
              Modular grant tiers & annual operating budget
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {MODULAR_GRANT_TIERS.map((item) => (
              <article key={item.tier} className="border border-border bg-card p-6">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-brick">
                  {item.tier}
                </div>
                <h3 className="mt-2 font-serif text-2xl leading-snug">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.deliverables}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="border border-border p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-brick">
                Projected annual revenue target ($75,000)
              </div>
              <table className="mt-4 w-full border-collapse text-sm">
                <tbody>
                  {GRANT_BUDGET_REVENUE.map(([source, amount]) => (
                    <tr key={source} className="border-b border-border">
                      <td className="py-2.5 pr-4">{source}</td>
                      <td className="py-2.5 text-right font-mono">{amount}</td>
                    </tr>
                  ))}
                  <tr className="font-semibold">
                    <td className="pt-3">Total projected revenue</td>
                    <td className="pt-3 text-right font-mono">$75,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="border border-border p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-brick">
                Projected annual operating expenses ($75,000)
              </div>
              <table className="mt-4 w-full border-collapse text-sm">
                <tbody>
                  {GRANT_BUDGET_EXPENSES.map(([expense, amount]) => (
                    <tr key={expense} className="border-b border-border">
                      <td className="py-2 pr-4">{expense}</td>
                      <td className="py-2 text-right font-mono">{amount}</td>
                    </tr>
                  ))}
                  <tr className="font-semibold">
                    <td className="pt-3">Total projected expenses</td>
                    <td className="pt-3 text-right font-mono">$75,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Disclosure: This operating budget is a planning proposal for 2026–2027 grant
            applications, not a claim of funds already raised or spent. Line items adjust for actual
            fiscal-sponsor administrative percentages (budgeted at ~8%), insurance quotes, and
            written grant terms.<strong> Current external institutional grants received to date: $0</strong>{" "}
            (independently supported by the publisher; all future awards ≥$5,000 will be logged here).
          </p>
        </section>

        <section id="work-samples" className="scroll-mt-28 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="small-caps text-xs text-brick">Portfolio for grant review</div>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl">
                Original reporting & public-resource work samples
              </h2>
            </div>
            <Link to="/reports" className="text-sm font-semibold text-brick hover:underline">
              Full {totalReports}-report archive →
            </Link>
          </div>

          <div className="divide-y divide-border border-b border-border">
            {CURATED_WORK_SAMPLES.map((sample) => (
              <article
                key={sample.href}
                className="grid gap-4 py-5 md:grid-cols-[15rem_1fr_auto] md:items-center"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-brick">
                  {sample.category}
                </div>
                <div>
                  <h3 className="font-serif text-2xl leading-snug">
                    <a href={sample.href} className="hover:underline">
                      {sample.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{sample.note}</p>
                </div>
                <a
                  href={sample.href}
                  className="inline-block border border-border px-4 py-2 text-xs font-semibold hover:border-primary"
                >
                  Inspect sample →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="calendar" className="scroll-mt-28 space-y-6">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-brick">Editorial roadmap & engagement</div>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">
              2026–2027 Reporting Calendar & Audience Plan
            </h2>
          </div>

          <div className="overflow-x-auto border border-border">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="p-3.5 font-mono text-xs uppercase">Window</th>
                  <th className="p-3.5 font-mono text-xs uppercase">Primary focus</th>
                  <th className="p-3.5 font-mono text-xs uppercase">Deliverable / status</th>
                </tr>
              </thead>
              <tbody>
                {REPORTING_CALENDAR_2026_27.map(([period, focus, output]) => (
                  <tr key={period} className="border-b border-border">
                    <td className="p-3.5 font-semibold whitespace-nowrap">{period}</td>
                    <td className="p-3.5">{focus}</td>
                    <td className="p-3.5 text-muted-foreground">{output}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border border-border bg-card p-6 text-sm leading-relaxed text-foreground/85">
            <div className="small-caps text-xs text-brick">
              Audience measurement & community listening commitment
            </div>
            <p className="mt-2">
              Bay Evidence tracks impact through privacy-respecting page and download records,
              primary-document click-throughs, community tips/submissions, public agency record
              releases, logged corrections, and physical flyer/survival-guide distribution across
              Alameda, San Francisco, and Contra Costa counties. Grant-supported cycles include
              quarterly three-county listening sessions with unhoused residents, frontline workers,
              and neighborhood organizations, with zero non-consensual photography of unhoused
              people.
            </p>
          </div>
        </section>

        <section id="policies" className="scroll-mt-28 space-y-8">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-brick">On-site charter governance</div>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">
              Full Institutional Governance Policies
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Published directly on bayevidence.com so grant reviewers and readers never depend on
              external repository permissions.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {GOVERNANCE_POLICIES.map((policy) => (
              <article key={policy.id} id={policy.id} className="border border-border p-6">
                <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
                  {policy.eyebrow}
                </div>
                <h3 className="mt-2 font-serif text-2xl">{policy.title}</h3>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                  {policy.effectiveDate}
                </p>
                <p className="mt-3 border-b border-border pb-4 text-sm italic text-muted-foreground">
                  {policy.summary}
                </p>
                <div className="mt-4 space-y-4">
                  {policy.sections.map((sec) => (
                    <div key={sec.heading}>
                      <h4 className="text-sm font-semibold">{sec.heading}</h4>
                      {sec.paragraphs.map((p) => (
                        <p key={p} className="mt-1.5 text-xs leading-relaxed text-foreground/85">
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap gap-5 border-t border-border pt-6 text-sm font-semibold">
            <Link to="/standards" className="text-brick hover:underline">
              Editorial Standards & Content Taxonomy →
            </Link>
            <Link to="/corrections" className="text-brick hover:underline">
              Live Public Corrections Ledger →
            </Link>
            <Link to="/methodology" className="text-brick hover:underline">
              Research Methodology & Evidence Tiers →
            </Link>
            <Link to="/kits" className="text-brick hover:underline">
              Funder, Civic & Outreach Kits →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
