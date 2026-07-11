import { createFileRoute } from "@tanstack/react-router";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PageHeader } from "@/components/editorial";
import { Cite, SourcesList } from "@/components/cite";
import { SPEND_ROWS, SPEND_TOTAL, HHAP_HOMEKEY_TOTAL } from "@/lib/data/spending";
import { pitLatestByCounty } from "@/lib/data/pit-counts";

export const Route = createFileRoute("/spending")({
  head: () => ({
    meta: [
      { title: "Program Spending & Outcomes · BAHEC" },
      {
        name: "description",
        content:
          "State and local homelessness spending in the Bay Area: HHAP rounds, Homekey rounds, and county budgets with reported outcomes.",
      },
      { property: "og:title", content: "Program Spending & Outcomes · BAHEC" },
      {
        property: "og:description",
        content:
          "How much the state and Bay Area counties spend on homelessness, and what they publicly report producing.",
      },
    ],
  }),
  component: SpendingPage,
});

const usd = (n: number) =>
  n >= 1_000_000_000
    ? `$${(n / 1_000_000_000).toFixed(2)}B`
    : n >= 1_000_000
      ? `$${(n / 1_000_000).toFixed(0)}M`
      : `$${n.toLocaleString()}`;

function SpendingPage() {
  // $ per person in the latest county PIT (rough per-PEH indicator).
  const countyBudgetIds = [
    "sf-hsh-2425",
    "alameda-2425",
    "sccc-osh-2425",
    "smc-2425",
    "cc-h3-2425",
  ];
  const latestByCounty = new Map(pitLatestByCounty().map((r) => [r.county, r.total]));
  const perPeh = SPEND_ROWS.filter((r) => countyBudgetIds.includes(r.id)).map((r) => {
    const pit = (latestByCounty as Map<string, number>).get(r.jurisdiction) ?? 0;
    return {
      county: r.jurisdiction,
      "$ per person counted": pit ? Math.round(r.allocated / pit) : 0,
    };
  });

  return (
    <>
      <PageHeader
        eyebrow="Program spending & outcomes"
        title="Homelessness dollars & what they buy"
        lede="Every line links to the primary allocation record. Where the awarding body publishes unit or people-served figures, those appear alongside the dollars — where they don't, the field is empty."
      />
      <div className="mx-auto max-w-7xl px-6 py-10 space-y-12">
        <section className="grid gap-4 sm:grid-cols-3">
          <Stat
            label="State $ awarded (HHAP + Homekey, Bay Area)"
            value={usd(HHAP_HOMEKEY_TOTAL)}
            cite={[1, 2]}
          />
          <Stat label="Programs tracked here" value={SPEND_ROWS.length.toString()} cite={0} />
          <Stat label="Combined tracked $" value={usd(SPEND_TOTAL)} cite={[1, 2, 3]} />
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">County FY24-25 budgets per person counted</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Adopted county homelessness budget divided by the most recent PIT county total. This is
            a rough indicator, not a per-person cost.
            <Cite n={[3, 4]} />
          </p>
          <div className="rounded-sm border border-border bg-background p-4">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={perPeh} margin={{ top: 10, right: 20, left: 0, bottom: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e0d6" />
                <XAxis dataKey="county" stroke="#666" fontSize={11} />
                <YAxis
                  stroke="#666"
                  fontSize={12}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{ fontSize: 12 }}
                  formatter={(v: number) => `$${v.toLocaleString()}`}
                />
                <Bar dataKey="$ per person counted" fill="#a1362b" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-4">Program-level ledger</h2>
          <div className="overflow-x-auto rounded-sm border border-border">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/40 text-left small-caps text-xs text-muted-foreground">
                <tr>
                  <th className="p-2">Program</th>
                  <th className="p-2">Jurisdiction</th>
                  <th className="p-2 text-right">Allocated</th>
                  <th className="p-2 text-right">Units</th>
                  <th className="p-2 text-right">People served</th>
                  <th className="p-2">Reporting date</th>
                  <th className="p-2">Source</th>
                </tr>
              </thead>
              <tbody>
                {SPEND_ROWS.map((r) => (
                  <tr key={r.id} className="border-t border-border align-top">
                    <td className="p-2 font-serif">
                      {r.program}
                      {r.note && <div className="mt-1 text-xs text-muted-foreground">{r.note}</div>}
                    </td>
                    <td className="p-2">{r.jurisdiction}</td>
                    <td className="p-2 text-right font-mono font-semibold">{usd(r.allocated)}</td>
                    <td className="p-2 text-right font-mono">
                      {r.unitsProduced?.toLocaleString() ?? "—"}
                    </td>
                    <td className="p-2 text-right font-mono">
                      {r.peopleServed?.toLocaleString() ?? "—"}
                    </td>
                    <td className="p-2 font-mono text-xs">{r.reportingDate}</td>
                    <td className="p-2">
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

        <SourcesList
          sources={[
            {
              n: 1,
              label: "Homekey Program awards",
              url: "https://www.hcd.ca.gov/grants-and-funding/homekey",
              publisher: "California HCD",
            },
            {
              n: 2,
              label: "Homeless Housing, Assistance and Prevention (HHAP) allocations",
              url: "https://bcsh.ca.gov/calich/hhap_program.html",
              publisher: "California BCSH / Cal ICH",
            },
            {
              n: 3,
              label: "SF HSH adopted budgets",
              url: "https://hsh.sfgov.org/about/budget/",
              publisher: "SF Dept. of Homelessness and Supportive Housing",
            },
            {
              n: 4,
              label: "Santa Clara Office of Supportive Housing budget",
              url: "https://osh.sccgov.org/",
              publisher: "Santa Clara County OSH",
            },
            {
              n: 5,
              label: "Alameda County homelessness spending",
              url: "https://homelessness.acgov.org/",
              publisher: "Alameda County",
            },
            {
              n: 6,
              label: "State Auditor Report 2023-102.1",
              url: "https://information.auditor.ca.gov/reports/2023-102.1/index.html",
              publisher: "California State Auditor",
              date: "2024",
            },
          ]}
        >
          Allocated dollars are not the same as spent dollars, and unit counts include units still
          in acquisition or conversion.
        </SourcesList>
      </div>
    </>
  );
}

function Stat({ label, value, cite }: { label: string; value: string; cite: number | number[] }) {
  return (
    <div className="catalog-card">
      <div className="small-caps text-xs text-brick">{label}</div>
      <div className="mt-2 font-serif text-3xl font-semibold text-foreground">
        {value}
        {cite ? <Cite n={cite} /> : null}
      </div>
    </div>
  );
}
