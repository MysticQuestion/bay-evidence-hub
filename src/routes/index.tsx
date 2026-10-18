import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { BREAKING_DEVELOPMENTS } from "@/lib/breaking-developments";
import { PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";
import { NEWS_ARCHIVE } from "@/lib/news-archive";
import { SPEND_ROWS } from "@/lib/data/spending";
import { PIT_LOCAL_2026 } from "@/lib/data/pit-local-2026";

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
          "Bay Evidence follows public claims from announcement to appropriation, contract, implementation, observable result, and durable outcome across Bay Area homelessness and housing systems.",
      },
      {
        property: "og:title",
        content: "Bay Evidence — What happened after the announcement?",
      },
      {
        property: "og:description",
        content:
          "Independent investigative research, public records, data, and accountability reporting that tests public claims against what can actually be demonstrated over time.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const STAGES = [
  {
    label: "Announced",
    detail: "An institution says it will act.",
    status: "claim",
  },
  {
    label: "Authorized",
    detail: "Law, policy, or administrative authority exists.",
    status: "record",
  },
  {
    label: "Funded",
    detail: "Money is appropriated, awarded, or budgeted.",
    status: "record",
  },
  {
    label: "Contracted",
    detail: "A provider or agency is formally responsible.",
    status: "record",
  },
  {
    label: "Implemented",
    detail:
      "The program, project, service, or enforcement action actually occurs.",
    status: "observed",
  },
  {
    label: "Measured",
    detail: "Outputs and conditions are documented.",
    status: "observed",
  },
  {
    label: "Durable",
    detail: "The result persists long enough to count as an outcome.",
    status: "outcome",
  },
] as const;

const MEASUREMENT_ROWS = [
  {
    measure: "Point-in-Time count",
    canShow: "People observed or estimated under a defined count method",
    cannotShow:
      "A complete census, causation, or where every person went afterward",
    destination: "/data",
  },
  {
    measure: "HMIS / service data",
    canShow: "Interactions recorded inside participating homelessness systems",
    cannotShow:
      "Everyone experiencing homelessness or everyone outside participating systems",
    destination: "/data/indicators",
  },
  {
    measure: "Shelter inventory",
    canShow: "Beds, units, and program capacity under a defined inventory",
    cannotShow: "Permanent housing exits or long-term housing stability",
    destination: "/data",
  },
  {
    measure: "Appropriation / award",
    canShow: "Authority or direction to use public money",
    cannotShow: "Completed expenditure, service delivery, or durable result",
    destination: "/follow-the-money",
  },
  {
    measure: "Contract",
    canShow: "Who is responsible, under what terms, and up to what amount",
    cannotShow:
      "That every service occurred or every performance target was met",
    destination: "/follow-the-money",
  },
  {
    measure: "Housing placement",
    canShow: "A person entered housing at a point in time",
    cannotShow:
      "Six-, twelve-, or twenty-four-month retention unless that is separately measured",
    destination: "/unknowns",
  },
] as const;

const RECEIPTS = [
  {
    eyebrow: "Richmond · implementation",
    title:
      "48 supportive-housing studios completed. Retention is still a later question.",
    text: "Richmond reports construction completion and a certificate of occupancy for Civic Center Apartments. That verifies physical capacity. It does not yet establish full occupancy, successful referrals, or long-term housing retention.",
    source:
      "https://www.ci.richmond.ca.us/4501/Civic-Center-Apartments-Homekey-Project",
    sourceLabel: "City of Richmond project record",
    internal: "/developments#BE-2026-10-02-070",
  },
  {
    eyebrow: "Oakland · procurement",
    title: "Qualification is not a contract award.",
    text: "Oakland's 2026–28 homelessness-services RFQ creates a pool of organizations that may become eligible for later contracts. The notice does not itself establish an award, an expenditure, service delivery, or an outcome.",
    source:
      "https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028",
    sourceLabel: "City of Oakland RFQ",
    internal: "/changes",
  },
  {
    eyebrow: "California · fiscal accountability",
    title:
      "Public spending totals are not the same thing as cost-effectiveness evidence.",
    text: "The California State Auditor documented major weaknesses in statewide homelessness cost and outcome tracking. Bay Evidence treats that gap as a reporting problem in its own right.",
    source: "https://information.auditor.ca.gov/reports/2023-102.1/index.html",
    sourceLabel: "California State Auditor 2023-102.1",
    internal: "/follow-the-money",
  },
  {
    eyebrow: "2026 counts · methodology",
    title:
      "A lower count is significant. It is not automatically an explanation.",
    text: "Local 2026 releases show different directions across Bay Area counties, while methods and release schedules differ. San Francisco also changed enumeration timing, which limits direct comparison without a method bridge.",
    source:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
    sourceLabel: "Regional synthesis of county releases",
    internal: "/data",
  },
] as const;

const EVIDENCE_STATUSES = [
  ["PROPOSED", "A plan, bill, recommendation, or request exists."],
  ["AUTHORIZED", "A legal or administrative decision permits action."],
  ["APPROPRIATED", "Funds are budgeted or directed."],
  ["CONTRACTED", "An agreement assigns responsibility."],
  ["IMPLEMENTED", "The activity or project has actually begun or occurred."],
  ["OBSERVED", "A condition or output has been documented."],
  ["UNRESOLVED", "The available record does not answer the next question."],
  [
    "UNABLE TO VERIFY",
    "Bay Evidence could not establish the claim from the accessible record.",
  ],
] as const;

function HomePage() {
  const latest = [...BREAKING_DEVELOPMENTS]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 3);
  const homekey = SPEND_ROWS.filter((row) => row.program.startsWith("Homekey"));
  const hhap = SPEND_ROWS.filter((row) => row.program.startsWith("HHAP"));
  const homekeyTotal = homekey.reduce((sum, row) => sum + row.allocated, 0);
  const homekeyUnits = homekey.reduce(
    (sum, row) => sum + (row.unitsProduced ?? 0),
    0,
  );
  const hhapTotal = hhap.reduce((sum, row) => sum + row.allocated, 0);
  const homekeyChart = homekey.map((row) => ({
    name: row.program.replace("Homekey ", ""),
    amount: Math.round(row.allocated / 1_000_000),
  }));

  const pitRows = PIT_LOCAL_2026.filter(
    (row) => typeof row.total === "number",
  ).map((row) => ({
    county: row.county,
    total: row.total ?? 0,
  }));
  const pitMax = Math.max(...pitRows.map((row) => row.total), 1);

  return (
    <div className="bay-home">
      <section className="relative overflow-hidden border-b border-border home-feature bg-[var(--stone-ink)] text-[var(--stone-paper)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(19rem,.8fr)] lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[.22em] text-[var(--stone-paper)]/65">
                Independent investigative research · Bay Area public systems
              </div>
              <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[.98] tracking-[-.025em] md:text-7xl lg:text-[5.6rem]">
                What happened after the announcement?
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[var(--stone-paper)]/82 md:text-xl">
                Bay Evidence follows public claims beyond the press conference:
                from policy and appropriation to contracts, implementation,
                observable conditions, and durable outcomes. When the record
                stops short, the missing proof stays visible.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/follow-the-money"
                  className="inline-flex min-h-12 items-center border border-[var(--stone-paper)] bg-[var(--stone-paper)] px-5 py-3 text-sm font-semibold text-[var(--stone-ink)] transition hover:-translate-y-0.5"
                >
                  Follow the money →
                </Link>
                <Link
                  to="/library"
                  className="inline-flex min-h-12 items-center border border-[var(--stone-paper)]/40 px-5 py-3 text-sm font-semibold transition hover:border-[var(--stone-paper)] hover:bg-white/10"
                >
                  Open the evidence library
                </Link>
                <Link
                  to="/changes"
                  className="inline-flex min-h-12 items-center px-2 py-3 text-sm font-semibold underline decoration-[var(--stone-paper)]/35 underline-offset-4 hover:decoration-current"
                >
                  See what changed
                </Link>
              </div>
            </div>

            <aside className="hidden sm:block border border-[var(--stone-paper)]/20 bg-black/15 p-6 backdrop-blur-sm">
              <div className="font-mono text-[10px] uppercase tracking-[.18em] text-[var(--stone-paper)]/55">
                The Bay Evidence test
              </div>
              <p className="mt-4 font-serif text-3xl leading-tight">
                A public action is not the same thing as a public result.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-px bg-[var(--stone-paper)]/15">
                {[
                  [
                    PUBLIC_CORPUS_RECORD_COUNT.toString(),
                    "live evidence records",
                  ],
                  [
                    NEWS_ARCHIVE.length.toString(),
                    "editor-reviewed news items",
                  ],
                  [
                    BREAKING_DEVELOPMENTS.length.toString(),
                    "tracked developments",
                  ],
                  [SPEND_ROWS.length.toString(), "program-spending lines"],
                ].map(([value, label]) => (
                  <div key={label} className="bg-[var(--stone-ink)]/80 p-4">
                    <div className="font-serif text-3xl">{value}</div>
                    <div className="mt-1 text-xs leading-snug text-[var(--stone-paper)]/60">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[var(--stone-paper)]/55">
                These are publication counts, not measures of the homelessness
                population or proof of program effectiveness.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section
        className="home-desk mx-auto max-w-7xl px-6 py-10"
        aria-labelledby="desk-heading"
      >
        <div className="home-desk-heading">
          <div>
            <div className="stone-section-kicker">The newsroom</div>
            <h2 id="desk-heading">Follow what changed.</h2>
            <p>
              Recent editorial updates, with the source and the limits kept in
              view.
            </p>
          </div>
          <Link to="/news" className="home-text-link">
            All reporting →
          </Link>
        </div>
        <div className="home-updates">
          {latest.map((item) => (
            <article key={item.id} className="home-update">
              <div className="home-update-meta">
                <span>{item.geography}</span>
                <time dateTime={item.updatedAt}>
                  Updated {item.updatedAt.slice(0, 10)}
                </time>
              </div>
              <h3>
                <a href={`/developments#${item.id}`}>{item.title}</a>
              </h3>
              <details>
                <summary>Read the brief</summary>
                <p>{item.summary}</p>
                <p>
                  <strong>What remains unresolved:</strong> {item.watch}
                </p>
              </details>
              <a href={`/developments#${item.id}`} className="home-text-link">
                Open evidence record →
              </a>
            </article>
          ))}
        </div>
        <nav className="home-tools" aria-label="Explore Bay Evidence">
          <Link to="/library">
            <strong>Evidence library</strong>
            <span>Find the source behind a claim</span>
          </Link>
          <Link to="/counties">
            <strong>County rooms</strong>
            <span>Explore records by place</span>
          </Link>
          <Link to="/follow-the-money">
            <strong>Follow the money</strong>
            <span>Trace public funding and contracts</span>
          </Link>
          <Link to="/get-help">
            <strong>Get help</strong>
            <span>Find housing and support resources</span>
          </Link>
        </nav>
      </section>

      <section className="border-b border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] lg:py-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="stone-section-kicker">The missing middle</div>
            <h2 className="mt-3 max-w-xl font-serif text-4xl leading-tight md:text-5xl">
              Governmental motion can be documented long before public
              consequence can.
            </h2>
            <div className="mt-5 max-w-xl space-y-4 text-sm leading-relaxed text-foreground/80">
              <p>
                Bay Evidence is an independent investigative research and
                public-accountability publication focused on what happens after
                governments, agencies, contractors, nonprofit organizations, and
                public institutions say they are responding to homelessness,
                housing instability, displacement, poverty, and related crises.
              </p>
              <p>
                The central concern is the distance between institutional
                activity and measurable consequence: where policy begins, how
                money moves, what agencies promise, what contractors are
                expected to deliver, what services actually occur, what
                conditions change, and which outcomes remain unknown.
              </p>
              <p className="font-semibold text-foreground">
                The announcement is treated as the beginning of the inquiry, not
                its conclusion.
              </p>
            </div>
          </div>

          <div className="grid gap-3">
            {STAGES.map((stage, index) => (
              <div
                key={stage.label}
                className="group grid gap-3 border border-border bg-background p-4 transition hover:-translate-y-0.5 hover:border-[var(--brick)] md:grid-cols-[2rem_minmax(0,1fr)] xl:grid-cols-[2rem_minmax(0,1fr)_minmax(0,1.5fr)_auto] md:items-center"
              >
                <div className="font-mono text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="font-serif text-xl">{stage.label}</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  {stage.detail}
                </div>
                <div className="justify-self-start border border-border px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-brick md:justify-self-end">
                  {stage.status}
                </div>
              </div>
            ))}
            <div className="mt-2 border-l-4 border-brick bg-muted/20 p-5 text-sm leading-relaxed">
              An appropriation is not treated as an expenditure. An expenditure
              is not automatically treated as a service. A service is not
              automatically treated as an outcome. A housing placement is not
              presumed to prove long-term housing stability.
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="max-w-4xl">
          <div className="stone-section-kicker">
            Different records answer different questions
          </div>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            One public number can be accurate and still be the wrong answer.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Homelessness policy is saturated with measures that are routinely
            presented as though they were interchangeable. They are not. Bay
            Evidence keeps the unit, population, geography, time period, method,
            and evidentiary limit attached to the claim.
          </p>
        </div>

        <div className="mt-8 overflow-x-auto border border-border">
          <table className="min-w-[900px] w-full border-collapse text-left text-sm">
            <thead className="bg-muted/35">
              <tr className="border-b border-border">
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider">
                  Record
                </th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider">
                  What it can establish
                </th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider">
                  What it cannot establish by itself
                </th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider">
                  Inspect
                </th>
              </tr>
            </thead>
            <tbody>
              {MEASUREMENT_ROWS.map((row) => (
                <tr
                  key={row.measure}
                  className="border-b border-border last:border-0 align-top"
                >
                  <td className="p-4 font-serif text-lg">{row.measure}</td>
                  <td className="p-4 leading-relaxed text-foreground/80">
                    {row.canShow}
                  </td>
                  <td className="p-4 leading-relaxed text-muted-foreground">
                    {row.cannotShow}
                  </td>
                  <td className="p-4">
                    <Link
                      to={row.destination}
                      className="font-semibold text-brick hover:underline"
                    >
                      Open →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-4xl">
              <div className="stone-section-kicker">Receipts, not rhetoric</div>
              <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
                The record becomes more useful when every claim is paired with
                its boundary.
              </h2>
            </div>
            <Link
              to="/methodology"
              className="text-sm font-semibold text-brick hover:underline"
            >
              Read the methodology →
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {RECEIPTS.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col border border-border bg-background p-6"
              >
                <div className="font-mono text-[10px] uppercase tracking-[.14em] text-brick">
                  {item.eyebrow}
                </div>
                <h3 className="mt-3 font-serif text-2xl leading-tight">
                  {item.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm">
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brick underline underline-offset-4"
                  >
                    {item.sourceLabel} ↗
                  </a>
                  <a
                    href={item.internal}
                    className="font-semibold hover:underline"
                  >
                    Bay Evidence record →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:items-start">
          <div>
            <div className="stone-section-kicker">Money is visible first</div>
            <h2 className="mt-3 font-serif text-4xl leading-tight">
              Billions can be traceable while the final outcome still is not.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Bay Evidence separates funding authority, awards, expenditures,
              capacity, people served, placements, and retention. The examples
              below come from the site's primary-source spending ledger. They
              are not added together to imply a single annual budget.
            </p>

            <div className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-3">
              <div className="bg-background p-5">
                <div className="font-serif text-3xl">
                  $<span>{(homekeyTotal / 1_000_000_000).toFixed(2)}B</span>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Bay Area Homekey awards tracked across rounds 1–3
                </div>
              </div>
              <div className="bg-background p-5">
                <div className="font-serif text-3xl">
                  {homekeyUnits.toLocaleString()}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  unit fields associated with those award rows
                </div>
              </div>
              <div className="bg-background p-5">
                <div className="font-serif text-3xl">
                  $<span>{(hhapTotal / 1_000_000_000).toFixed(2)}B</span>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Bay Area HHAP allocations tracked across rounds 1–5
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 text-sm">
              <Link
                to="/spending"
                className="font-semibold text-brick hover:underline"
              >
                Open the spending ledger →
              </Link>
              <Link
                to="/follow-the-money"
                className="font-semibold hover:underline"
              >
                Follow the full accountability chain →
              </Link>
            </div>
          </div>

          <div className="border border-border bg-background p-5">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-brick">
                  Homekey · Bay Area awards
                </div>
                <h3 className="mt-1 font-serif text-2xl">
                  Awarded dollars by round
                </h3>
              </div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                USD millions
              </div>
            </div>
            <div
              className="mt-5 h-72 w-full"
              role="img"
              aria-label="Bar chart of Bay Area Homekey awards by funding round, in millions of dollars. Exact values are available in the spending ledger and chart tooltip."
            >
              <ResponsiveContainer>
                <BarChart
                  data={homekeyChart}
                  margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                    tickFormatter={(value) => "$" + value + "M"}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--background)",
                      border: "1px solid var(--border)",
                      fontSize: 12,
                    }}
                    formatter={(value) => [
                      "$" + Number(value).toLocaleString() + "M",
                      "Awarded",
                    ]}
                  />
                  <Bar dataKey="amount" fill="var(--brick)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Award values and associated unit fields are taken from the Bay
              Evidence ledger sourced to California HCD. Awarded dollars and
              reported units do not, by themselves, prove occupancy, service
              quality, housing retention, or cost per durable outcome.
            </p>
            <a
              href="https://www.hcd.ca.gov/grants-and-funding/homekey"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs font-semibold text-brick hover:underline"
            >
              California HCD Homekey source ↗
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-border home-feature bg-[var(--stone-ink)] text-[var(--stone-paper)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.18em] text-[var(--stone-paper)]/55">
                Counts are estimates, not explanations
              </div>
              <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
                A regional decline can coexist with local increases, method
                changes, and unanswered questions about where people went.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--stone-paper)]/70">
                Bay Evidence does not flatten county releases into a single
                victory-or-failure narrative. Local Point-in-Time estimates
                describe particular observation systems. They do not
                independently establish permanent housing placement,
                displacement to a neighboring jurisdiction, or long-term
                retention.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                <Link
                  to="/data"
                  className="font-semibold underline underline-offset-4"
                >
                  Open the data desk →
                </Link>
                <Link
                  to="/reports/2026-pit-demographic-divergence"
                  className="font-semibold underline underline-offset-4"
                >
                  Read Beyond Visibility →
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              {pitRows.map((row) => (
                <div key={row.county}>
                  <div className="mb-1 flex items-end justify-between gap-4 text-sm">
                    <span className="font-semibold">{row.county}</span>
                    <span className="font-mono text-xs text-[var(--stone-paper)]/65">
                      {row.total.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden bg-white/10">
                    <div
                      className="h-full bg-[var(--brick)]"
                      style={{
                        width: Math.max(4, (row.total / pitMax) * 100) + "%",
                      }}
                    />
                  </div>
                </div>
              ))}
              <p className="pt-2 text-xs leading-relaxed text-[var(--stone-paper)]/55">
                2026 local releases included in the Bay Evidence regional
                synthesis. Methods differ by county; San Francisco changed
                enumeration timing and is not plotted here because the current
                local data note does not carry a standalone total.
              </p>
              <a
                href={PIT_LOCAL_2026[0].sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold underline underline-offset-4"
              >
                Regional source synthesis ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)]">
          <div>
            <div className="stone-section-kicker">A regional publication</div>
            <h2 className="mt-3 font-serif text-4xl leading-tight">
              Homelessness systems are local. Housing markets, displacement,
              money, and people are not.
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                San Francisco, Oakland, Berkeley, Richmond, counties, Continuums
                of Care, housing authorities, health systems, state departments,
                federal agencies, and nonprofit providers operate under
                overlapping but different rules.
              </p>
              <p>
                Bay Evidence uses regional comparison as an investigative
                method. The purpose is not to pretend that every county is
                directly comparable; it is to make differences in governance,
                measurement, spending, implementation, and outcome reporting
                visible.
              </p>
            </div>
            <Link
              to="/counties"
              className="mt-6 inline-block text-sm font-semibold text-brick hover:underline"
            >
              Enter the county evidence rooms →
            </Link>
          </div>

          <div className="border border-border p-6">
            <div className="font-mono text-[10px] uppercase tracking-[.14em] text-brick">
              Oakland depth desk
            </div>
            <h3 className="mt-3 font-serif text-3xl">
              One city, several public systems.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Oakland is treated as a depth area where service requests,
              encampment policy, housing interventions, contracts, spending,
              workforce initiatives, and public records can be examined together
              without pretending that they are one program.
            </p>
            <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2">
              <Link
                to="/oak-311"
                className="bg-background p-4 transition hover:bg-muted/30"
              >
                <div className="font-serif text-lg">OAK311</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Live service-request evidence
                </div>
              </Link>
              <Link
                to="/spending"
                className="bg-background p-4 transition hover:bg-muted/30"
              >
                <div className="font-serif text-lg">Spending</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Program and budget records
                </div>
              </Link>
              <Link
                to="/follow-the-money"
                className="bg-background p-4 transition hover:bg-muted/30"
              >
                <div className="font-serif text-lg">Follow the Money</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Funding-to-outcome chain
                </div>
              </Link>
              <Link
                to="/counties/$slug"
                params={{ slug: "alameda" }}
                className="bg-background p-4 transition hover:bg-muted/30"
              >
                <div className="font-serif text-lg">Alameda evidence room</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  County records and counts
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
            <div>
              <div className="stone-section-kicker">
                Uncertainty is part of the record
              </div>
              <h2 className="mt-3 font-serif text-4xl leading-tight">
                Bay Evidence would rather publish an unknown than manufacture
                certainty.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Public discourse often rewards premature certainty: a number
                becomes a headline, an announcement becomes an accomplishment,
                correlation becomes explanation, and institutional language
                becomes accepted fact through repetition. Bay Evidence keeps
                unresolved states explicit.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                <Link
                  to="/unknowns"
                  className="font-semibold text-brick hover:underline"
                >
                  Open the unknowns registry →
                </Link>
                <Link
                  to="/corrections"
                  className="font-semibold hover:underline"
                >
                  Review corrections →
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {EVIDENCE_STATUSES.map(([status, meaning]) => (
                <div
                  key={status}
                  className="border border-border bg-background p-4"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[.12em] text-brick">
                    {status}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {meaning}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="max-w-4xl">
          <div className="stone-section-kicker">
            Newsroom + evidentiary record
          </div>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            Readers should be able to move backward from a conclusion to the
            material supporting it.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Public documents, government reports, legislation, audits,
            contracts, budgets, research, court proceedings, administrative
            data, investigative journalism, and institutional statements are
            gathered into a common research record. Their evidentiary strength
            is not assumed to be equal. Primary records, audited financial
            material, empirical research, reporting, and first-person
            documentation answer different questions.
          </p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-4">
          <Link
            to="/library"
            className="group border border-border p-5 transition hover:-translate-y-0.5 hover:border-brick"
          >
            <div className="font-serif text-2xl">Evidence library</div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Search the public source ledger.
            </p>
            <div className="mt-5 text-sm font-semibold text-brick">Open →</div>
          </Link>
          <Link
            to="/documents"
            className="group border border-border p-5 transition hover:-translate-y-0.5 hover:border-brick"
          >
            <div className="font-serif text-2xl">Primary documents</div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Inspect the underlying record.
            </p>
            <div className="mt-5 text-sm font-semibold text-brick">Open →</div>
          </Link>
          <Link
            to="/timeline"
            className="group border border-border p-5 transition hover:-translate-y-0.5 hover:border-brick"
          >
            <div className="font-serif text-2xl">Chronology</div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Follow developments through time.
            </p>
            <div className="mt-5 text-sm font-semibold text-brick">Open →</div>
          </Link>
          <Link
            to="/news"
            className="group border border-border p-5 transition hover:-translate-y-0.5 hover:border-brick"
          >
            <div className="font-serif text-2xl">News archive</div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Review editor-filtered public-source intake.
            </p>
            <div className="mt-5 text-sm font-semibold text-brick">Open →</div>
          </Link>
        </div>
      </section>

      <section className="border-y border-border home-feature bg-[var(--stone-ink)] text-[var(--stone-paper)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="font-mono text-[10px] uppercase tracking-[.18em] text-[var(--stone-paper)]/55">
                Comparability over volume
              </div>
              <h2 className="mt-3 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
                The long-term value is not a larger pile of articles. It is a
                record that can show whether conditions actually changed.
              </h2>
              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--stone-paper)]/70">
                A sustained record can show whether a location repeatedly
                returns to the same condition, whether money repeatedly stalls
                between authorization and implementation, whether agencies
                redefine success, whether interventions persist, and whether
                conditions improve across years rather than news cycles.
              </p>
            </div>
            <div className="border border-[var(--stone-paper)]/20 p-6">
              <div className="font-mono text-[10px] uppercase tracking-[.14em] text-[var(--stone-paper)]/55">
                Research practice
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--stone-paper)]/75">
                <li>Claims should be sourced.</li>
                <li>Money should be traceable.</li>
                <li>Method changes should be disclosed.</li>
                <li>Unknowns should remain visible.</li>
                <li>Corrections should stay public.</li>
                <li>
                  Programs should be judged against durable human outcomes.
                </li>
              </ul>
              <Link
                to="/standards"
                className="mt-6 inline-block text-sm font-semibold underline underline-offset-4"
              >
                Editorial standards →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,.65fr)] lg:items-end">
          <div>
            <div className="stone-section-kicker">Why Bay Evidence exists</div>
            <h2 className="mt-3 max-w-5xl font-serif text-5xl leading-[1.04] md:text-6xl">
              Public institutions should be evaluated according to what can be
              demonstrated over time.
            </h2>
            <p className="mt-6 max-w-4xl text-base leading-relaxed text-muted-foreground">
              Bay Evidence sits between investigative journalism, public-record
              research, policy analysis, civic data work, and institutional
              accountability. It is not simply a homelessness news site, and it
              is not merely a database of documents. Its purpose is to build a
              durable public record of what the Bay Area said it would do, what
              it actually did, what changed afterward, and what the evidence
              still cannot prove.
            </p>
          </div>

          <div className="grid gap-3">
            <Link
              to="/reports"
              className="min-h-12 border border-primary bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Read investigations
            </Link>
            <Link
              to="/library"
              className="min-h-12 border border-border px-5 py-3 text-center text-sm font-semibold hover:border-brick"
            >
              Inspect the evidence
            </Link>
            <Link
              to="/tips"
              className="min-h-12 px-5 py-3 text-center text-sm font-semibold text-brick underline underline-offset-4"
            >
              Send information to the desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
