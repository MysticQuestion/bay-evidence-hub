import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { ALL_ONLINE_REPORTS } from "@/lib/reports/weekly-syntheses";
import { NewsletterSignupCard } from "@/components/newsletter-signup";

export const Route = createFileRoute("/students")({
  head: () => ({
    meta: [
      {
        title:
          "Student, Community & Civil-Servant Research Hub · Bay Evidence",
      },
      {
        name: "description",
        content:
          "Syllabus-ready investigative primers, open public-records capstone questions, CPRA templates, and a Bay Area homelessness & housing acronym decoder for students, researchers, advocates, and public employees.",
      },
    ],
  }),
  component: StudentsAndResearchersHubPage,
});

const PRIMERS = [
  {
    number: "01",
    audience: "Students · Community Advocates · Journalists",
    title: "How to Read a City Council or County Board Agenda Packet",
    steps: [
      "Separate the Staff Report from the Action Minutes: an agenda packet shows what staff asked the governing body to authorize—not whether the board actually passed it, amended it, or pulled it.",
      "Check the Consent Calendar mass motion: in Alameda County, Oakland, Berkeley, San Francisco, and Contra Costa, tens of millions in shelter and housing contract amendments pass without debate on the consent calendar.",
      "Look for retroactive dates and master-contract pool numbers (e.g., MC 902012 or MC 902826): an increase to a pooled 'not-to-exceed' ceiling is legal authority to contract, not cash disbursed or new shelter beds opened.",
    ],
    toolHref: "/follow-the-money",
    toolLabel: "Inspect the Spending Ledger →",
  },
  {
    number: "02",
    audience: "Policy Researchers · Legislative Staff · Grantmakers",
    title: "Appropriation vs. Contract vs. Actual Expenditure",
    steps: [
      "Stage 1–3 (Announced / Authorized / Funded): A ballot measure (Measure W, Prop. C), state HHAP allocation, or council resolution designates a funding source—no provider has been paid yet.",
      "Stage 4–5 (Contracted / Implemented): Only a signed Standard Agreement or executed vendor contract with invoice vouchers and HMIS bed-night records proves money reached operations.",
      "Stage 6–7 (Measured / Durable): A one-night Point-in-Time count or camp-cleanup tally does not prove durable housing exits. Always ask for 6- and 12-month housing-retention rates.",
    ],
    toolHref: "/reports",
    toolLabel: "Read Follow-the-Money Briefs →",
  },
  {
    number: "03",
    audience: "Seminars · Capstone Teams · Neighborhood Researchers",
    title: "Filing Your First California Public Records Act (CPRA) Request",
    steps: [
      "Under Cal. Gov. Code § 7920.000 et seq., any person—including students and non-residents—can request executed contracts, vendor invoices, shelter occupancy reports, and Clerk action minutes.",
      "Ask for discrete, identifiable records rather broad questions: e.g., 'All executed agreements, amendments, and monthly invoice summaries under Master Contract 902826 from January 1, 2027 to present.'",
      "Agencies must respond within 10 business days with a determination (with a limited extension of up to 14 business days). Before January 1, 2027, both limits were counted in calendar days. Use Bay Evidence's local-browser CPRA builder to draft and track your request.",
    ],
    toolHref: "/citizens-transparency/records-request",
    toolLabel: "Open CPRA / FOIA Request Builder →",
  },
] as const;

const ACRONYMS = [
  {
    term: "HHAP",
    full: "Homeless Housing, Assistance and Prevention Grant",
    meaning:
      "California's primary flexible state block grant distributed by HCD to big cities (42%), Continuums of Care (30%), and counties (28%) based on PIT shares.",
    caveat:
      "State 'allocations' are conditional; funds do not move until HCD executes a Standard Agreement and verifies Housing Element / spending milestones.",
  },
  {
    term: "CoC",
    full: "Continuum of Care",
    meaning:
      "Regional planning body required by HUD to coordinate federal homelessness funding, HMIS data, and annual Point-in-Time counts (e.g., CA-502 Oakland/Berkeley/Alameda County, CA-501 San Francisco, CA-505 Contra Costa).",
    caveat:
      "CoC NOFO awards renew existing supportive-housing leases as well as new projects; delayed federal awards can create Q1 operating gaps.",
  },
  {
    term: "PIT & HIC",
    full: "Point-in-Time Count & Housing Inventory Count",
    meaning:
      "HUD-mandated one-night winter snapshot of sheltered and unsheltered people (PIT) paired with that night's inventory of emergency, transitional, and supportive beds (HIC).",
    caveat:
      "Cross-sectional snapshot subject to weather, volunteer coverage, and methodology shifts—never a causal measure of whether a specific policy 'worked.'",
  },
  {
    term: "HMIS",
    full: "Homeless Management Information System",
    meaning:
      "Local client-level database tracking shelter entries, Coordinated Entry assessments, length of stay, and exits to permanent housing.",
    caveat:
      "Domestic-violence providers are barred by VAWA from entering data into HMIS, and street-level contacts outside funded programs are undercounted.",
  },
  {
    term: "CES",
    full: "Coordinated Entry System",
    meaning:
      "Standardized countywide assessment and prioritization queue matching unhoused residents to limited shelter and permanent supportive housing openings.",
    caveat:
      "Being assessed in CES places a resident in a prioritization pool; it is not a housing voucher or guaranteed placement timeline.",
  },
  {
    term: "Measure W (Alameda)",
    full: "Alameda County 2020 Half-Cent Sales Tax",
    meaning:
      "Ten-year countywide general sales tax generating ~\$170M/year after prolonged litigation concluded; split between the Home Together homelessness fund and safety-net services.",
    caveat:
      "Work-session board 'direction' on percentage splits is not an appropriation until adopted in formal county budget actions.",
  },
  {
    term: "Prop. C / OCOH (SF)",
    full: "San Francisco Proposition C (2018) · Our City, Our Home Fund",
    meaning:
      "Gross-receipts tax on large San Francisco businesses dedicated by voter-mandated percentages to permanent housing, mental health, prevention, and shelter.",
    caveat:
      "Altering voter-locked category caps requires a subsequent ballot measure (two-thirds threshold depending on structure), not a unilateral mayoral announcement.",
  },
  {
    term: "Homekey / Homekey+",
    full: "California HCD Homekey Capital Program (and Prop. 1 Homekey+)",
    meaning:
      "State capital and initial operating grants converting hotels, motels, and commercial buildings into permanent supportive or interim housing.",
    caveat:
      "Capital acquisition awards often require separate local multi-year operating subsidies after initial state operating reserves expire.",
  },
  {
    term: "PSH vs. RRH",
    full: "Permanent Supportive Housing vs. Rapid Rehousing",
    meaning:
      "PSH pairs long-term deep rent subsidies with wraparound services for chronically unhoused people with disabilities; RRH provides time-limited (often 6–24 month) move-in and rent assistance.",
    caveat:
      "When an RRH subsidy cliffs in a high-rent Bay Area market without wage growth or a permanent voucher, households face elevated return-to-homelessness risk.",
  },
  {
    term: "CORE / H3 (Contra Costa)",
    full: "Coordinated Outreach, Referral, and Engagement / Health, Housing & Homeless Services",
    meaning:
      "Contra Costa County's countywide mobile street-outreach network (CORE) and lead Continuum of Care division within Contra Costa Health (H3).",
    caveat:
      "Outreach contact counts measure engagement touchpoints, not distinct individuals placed into shelter or permanent housing.",
  },
] as const;

function StudentsAndResearchersHubPage() {
  const [query, setQuery] = useState("");

  const openQuestionsFromReports = useMemo(() => {
    return [...ALL_ONLINE_REPORTS]
      .reverse()
      .slice(0, 6)
      .flatMap((rep) =>
        rep.openQuestions.slice(0, 1).map((question) => ({
          reportNumber: rep.number,
          reportTitle: rep.title,
          reportSlug: rep.slug,
          geography: rep.geography,
          question,
        })),
      );
  }, []);

  const filteredAcronyms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ACRONYMS;
    return ACRONYMS.filter(
      (a) =>
        a.term.toLowerCase().includes(q) ||
        a.full.toLowerCase().includes(q) ||
        a.meaning.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      <PageHeader
        eyebrow="Public-interest research · Education & civic capacity"
        title="Student, Community & Civil-Servant Research Hub"
        lede="Practical public-records primers, open investigative capstone questions, citation-ready datasets, and a Bay Area housing-systems acronym decoder for university seminars, community advocates, legislative staff, and agency analysts."
      />

      <main className="mx-auto max-w-6xl space-y-14 px-6 py-10 md:py-14">
        {/* 1. Investigative Primers */}
        <section aria-labelledby="primers-heading">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="stone-section-kicker">Field &amp; Classroom Primers</div>
            <h2 id="primers-heading" className="mt-2 font-serif text-3xl md:text-4xl">
              How to verify public homelessness claims from primary records
            </h2>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {PRIMERS.map((primer) => (
              <article
                key={primer.number}
                className="flex flex-col justify-between border border-border border-t-2 border-t-[var(--brick)] bg-card p-6"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-brick">
                    Primer {primer.number} · {primer.audience}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl leading-snug">
                    {primer.title}
                  </h3>
                  <ul className="mt-4 list-disc space-y-2.5 pl-4 text-xs leading-relaxed text-foreground/85">
                    {primer.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href={primer.toolHref}
                  className="mt-6 inline-block border-t border-border pt-3 text-xs font-semibold text-brick hover:underline"
                >
                  {primer.toolLabel}
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 2. Adopt-an-Open-Question Board for Seminars, Students & Civic Researchers */}
        <section aria-labelledby="capstone-questions-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="stone-section-kicker">
                Open Questions · Seminars &amp; Public Employees
              </div>
              <h2
                id="capstone-questions-heading"
                className="mt-2 font-serif text-3xl md:text-4xl"
              >
                Adopt an unanswered public-records question
              </h2>
            </div>
            <Link
              to="/unknowns"
              className="text-sm font-semibold text-brick hover:underline"
            >
              View full Evidence Gaps ledger →
            </Link>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            UC Berkeley, CSU, community-college journalism/policy courses,
            neighborhood researchers, and civil servants are invited to obtain
            the missing primary documents (executed contracts, clerk minutes,
            invoice summaries, or HMIS outcome tables) that resolve any open
            question below. Verified primary-document submissions receive named
            source credit in the updated Bay Evidence brief.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {openQuestionsFromReports.map((item) => (
              <article
                key={`${item.reportSlug}-${item.question}`}
                className="border border-border bg-[var(--stone-paper-light)] p-5"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-brick">
                  From Brief No. {item.reportNumber} · {item.geography}
                </div>
                <p className="mt-2 font-serif text-lg leading-snug">
                  “{item.question}”
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs">
                  <a
                    href={`/reports/${item.reportSlug}`}
                    className="font-semibold text-brick hover:underline"
                  >
                    Read Brief No. {item.reportNumber} →
                  </a>
                  <Link
                    to="/contribute"
                    className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground hover:underline"
                  >
                    Submit primary record ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Searchable Acronym & System Decoder */}
        <section aria-labelledby="acronym-decoder-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="stone-section-kicker">Plain-Language Reference</div>
              <h2
                id="acronym-decoder-heading"
                className="mt-2 font-serif text-3xl md:text-4xl"
              >
                Bay Area Homelessness &amp; Housing Finance Decoder
              </h2>
            </div>
            <div className="w-full sm:w-72">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter terms (e.g. HHAP, Measure W, CES)…"
                aria-label="Filter homelessness and housing acronyms"
                className="w-full border border-border bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="mt-6 divide-y divide-border border-b border-border">
            {filteredAcronyms.map((item) => (
              <article
                key={item.term}
                className="grid gap-4 py-5 md:grid-cols-[12rem_1fr]"
              >
                <div>
                  <div className="font-serif text-2xl font-semibold text-brick">
                    {item.term}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {item.full}
                  </div>
                </div>
                <div>
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {item.meaning}
                  </p>
                  <p className="mt-2 border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                    <strong>Evidentiary caution:</strong> {item.caveat}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <NewsletterSignupCard sourcePath="/students" />
      </main>
    </>
  );
}
