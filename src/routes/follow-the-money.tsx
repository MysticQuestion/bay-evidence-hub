import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { EditorialImage } from "@/components/editorial-image";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { MONEY_CHAIN } from "@/lib/accountability-architecture";
import { SPEND_ROWS, HHAP_HOMEKEY_TOTAL } from "@/lib/data/spending";

export const Route = createFileRoute("/follow-the-money")({
  head: () => ({
    meta: [
      { title: "Follow the Money · Framework + Partial Ledger · Bay Evidence" },
      {
        name: "description",
        content:
          "A Bay Evidence fiscal-accountability framework and partial ledger connecting appropriations, expenditures, providers, capacity, people served, and durable outcomes where the public record permits.",
      },
    ],
    links: [{ rel: "canonical", href: "/follow-the-money" }],
  }),
  component: FollowMoneyPage,
});

const QUESTIONS = [
  "How much money was appropriated?",
  "How much was actually obligated and spent?",
  "Which agency, contractor, or provider controlled the funds?",
  "What capacity was purchased or created?",
  "How many people actually received the service?",
  "What housing, health, safety, or retention result followed?",
  "How long did the result last, and what was the cost per durable outcome?",
] as const;

const CHAIN_BREAKS = [
  {
    break: "Appropriation ≠ expenditure",
    detail:
      "Adopted budgets and award notices state authority to spend. They do not prove dollars left the treasury or reached a provider.",
  },
  {
    break: "Expenditure ≠ people served",
    detail:
      "Contract payments can be made without a published count of unique individuals who received the funded service in the same period.",
  },
  {
    break: "Placement ≠ retention",
    detail:
      "A housing placement is an output. Durable outcome requires retention and return-to-homelessness measures over defined intervals.",
  },
  {
    break: "State program totals ≠ local outcome trails",
    detail:
      "The California State Auditor (Report 2023-102.1) found Cal ICH had not continued statewide cost-and-outcome tracking after its 2023 assessment covering FY 2018–19 through 2020–21.",
  },
] as const;

const usd = (n: number) =>
  n >= 1_000_000_000
    ? `$${(n / 1_000_000_000).toFixed(2)}B`
    : n >= 1_000_000
      ? `$${(n / 1_000_000).toFixed(0)}M`
      : `$${n.toLocaleString()}`;

function FollowMoneyPage() {
  const sfRows = SPEND_ROWS.filter((r) => r.jurisdiction === "San Francisco");
  const homekeyRows = SPEND_ROWS.filter((r) => r.program.startsWith("Homekey"));

  return (
    <>
      <PageHeader
        eyebrow="Fiscal Accountability · Framework + Partial Ledger"
        title="Follow the money all the way to durable outcomes"
        lede="This is a published method and a partial ledger, not yet a comprehensive expenditure-to-outcome database. A spending total does not show what was delivered or whether conditions improved."
      />
      <main className="mx-auto max-w-6xl space-y-12 px-6 py-10">
        <section className="border-l-4 border-brick bg-muted/20 p-5 text-sm leading-relaxed text-foreground/85">
          <strong>Current status:</strong> framework + partial ledger. The page is intentionally
          explicit about where the chain breaks. Rows are not described as complete unless
          appropriation, expenditure, delivery, people served, and durable outcome evidence can be
          matched for the same program and period.
        </section>

        <EditorialImage image={EDITORIAL_IMAGES.civic} ratio="wide" />

        <section className="border border-border p-6">
          <div className="small-caps text-xs text-brick">Publication track</div>
          <p className="mt-3 text-sm leading-relaxed text-foreground/85">
            Follow the Money briefs may be published alongside Evidence Briefs when the source
            record is strong enough. One series asks what the evidence record shows; this series
            asks where the dollars went and what durable result is documented. The on-site ledger
            remains partial until that chain can be demonstrated across more programs and
            jurisdictions.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <Link to="/reports" className="font-semibold text-brick hover:underline">
              Reports archive →
            </Link>
            <Link to="/spending" className="text-muted-foreground hover:text-brick">
              Program spending ledger →
            </Link>
          </div>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">The accountability chain</div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {MONEY_CHAIN.map((step, index) => (
              <span key={step} className="contents">
                <span className="rounded-sm border border-border px-3 py-2 text-sm text-foreground/85">
                  {step}
                </span>
                {index < MONEY_CHAIN.length - 1 && (
                  <span aria-hidden="true" className="text-muted-foreground">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">The weak question</div>
            <p className="mt-3 font-serif text-2xl">“How much did government spend?”</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Appropriation does not establish expenditure. Expenditure does not establish access.
              Access does not establish a durable result.
            </p>
          </div>
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">The stronger question</div>
            <p className="mt-3 font-serif text-2xl">
              “What did the money buy, who delivered it, who received it, and what happened next?”
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The answer should identify the population served, the time period, the outcome
              measured, and whether the result lasted.
            </p>
          </div>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">
            Seven questions for every funding claim
          </div>
          <ol className="mt-5 divide-y divide-border border-y border-border">
            {QUESTIONS.map((question, index) => (
              <li key={question} className="grid grid-cols-[3rem_1fr] gap-4 py-4">
                <span className="font-mono text-xs text-brick">0{index + 1}</span>
                <span className="font-serif text-lg leading-snug">{question}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">
            Where the public record usually breaks
          </div>
          <h2 className="mt-2 font-serif text-3xl">Chain breaks</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {CHAIN_BREAKS.map((item) => (
              <div key={item.break} className="grid gap-2 py-5 md:grid-cols-[16rem_1fr]">
                <div className="font-serif text-lg">{item.break}</div>
                <p className="text-sm leading-relaxed text-foreground/85">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">
            Verified anchors in the partial ledger
          </div>
          <h2 className="mt-2 font-serif text-3xl">What the public record currently shows</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Figures below are limited to primary allocation or adopted-budget sources already in the
            spending ledger. Outcome cells remain empty where the awarding body has not published a
            matching people-served or retention figure for the same row.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="border border-border p-5">
              <div className="small-caps text-xs text-brick">HHAP + Homekey (Bay Area)</div>
              <div className="mt-2 font-serif text-3xl">{usd(HHAP_HOMEKEY_TOTAL)}</div>
              <p className="mt-2 text-xs text-muted-foreground">
                Sum of tracked state program awards in the ledger. Allocated, not necessarily
                expended.
              </p>
            </div>
            <div className="border border-border p-5">
              <div className="small-caps text-xs text-brick">San Francisco HSH adopted</div>
              <div className="mt-2 space-y-1">
                {sfRows.map((r) => (
                  <div key={r.id} className="flex justify-between gap-4 text-sm">
                    <span className="text-muted-foreground">
                      {r.program.replace("HSH Department Budget ", "")}
                    </span>
                    <span className="font-mono font-semibold">{usd(r.allocated)}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Source: SF.gov adopted HSH budget reports. FY25-26 adopted July 2025.
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left">
                  <th className="px-4 py-3 font-medium text-muted-foreground">Program</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Jurisdiction</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                    Allocated
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Units</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Source</th>
                </tr>
              </thead>
              <tbody>
                {[...homekeyRows, ...sfRows].map((r) => (
                  <tr key={r.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 font-serif">{r.program}</td>
                    <td className="px-4 py-3">{r.jurisdiction}</td>
                    <td className="px-4 py-3 text-right font-mono font-semibold">
                      {usd(r.allocated)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono">
                      {r.unitsProduced?.toLocaleString() ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={r.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brick hover:underline"
                      >
                        Open ↗
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rule-top pt-6 text-sm">
          <Link to="/spending" className="font-semibold text-brick hover:underline">
            Open the full spending evidence view →
          </Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/library" className="text-muted-foreground hover:text-brick">
            Search audits and fiscal records →
          </Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/reports" className="text-muted-foreground hover:text-brick">
            Reports archive →
          </Link>
        </section>
      </main>
    </>
  );
}
