import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { PageHeader } from "@/components/editorial";
import { Cite, SourcesList } from "@/components/cite";
import { RHNA_ROWS, RHNA_REGIONAL } from "@/lib/data/rhna";

export const Route = createFileRoute("/housing-gap")({
  head: () => ({
    meta: [
      { title: "Housing Production vs Need · BAHEC" },
      {
        name: "description",
        content:
          "RHNA 6th cycle allocations (2023–2031) versus permits issued to date in the nine Bay Area counties.",
      },
      { property: "og:title", content: "Housing Production vs Need · BAHEC" },
      {
        property: "og:description",
        content: "How Bay Area counties compare to their state-mandated housing targets.",
      },
    ],
  }),
  component: HousingGapPage,
});

function HousingGapPage() {
  const rows = RHNA_ROWS.slice().sort((a, b) => b.allocated - a.allocated);
  const chartData = rows.map((r) => ({
    county: r.county,
    Allocated: r.allocated,
    Permitted: r.permitted,
  }));
  const shortfallPct = (
    ((RHNA_REGIONAL.allocated - RHNA_REGIONAL.permitted) / RHNA_REGIONAL.allocated) *
    100
  ).toFixed(1);

  return (
    <>
      <PageHeader
        eyebrow="Housing production vs need"
        title="RHNA 6th cycle: allocated vs permitted"
        lede="ABAG assigns each Bay Area jurisdiction a Regional Housing Needs Allocation for the 2023–2031 cycle. HCD tracks how many housing permits each city actually issues."
      />
      <div className="mx-auto max-w-7xl px-6 py-10 space-y-12">
        <section className="grid gap-4 sm:grid-cols-3">
          <Stat
            label="Regional RHNA (2023–2031)"
            value={RHNA_REGIONAL.allocated.toLocaleString()}
            cite={1}
          />
          <Stat
            label="Permits issued to date"
            value={RHNA_REGIONAL.permitted.toLocaleString()}
            cite={2}
          />
          <Stat label="Cycle shortfall" value={`${shortfallPct}%`} cite={2} />
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">Allocated vs permitted by county</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Grouped bars compare 8-year RHNA allocation to cumulative permits issued through the
            most recent HCD APR reporting cycle.
            <Cite n={[1, 2]} />
          </p>
          <div className="rounded-sm border border-border bg-background p-4">
            <ResponsiveContainer width="100%" height={420}>
              <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e0d6" />
                <XAxis
                  dataKey="county"
                  stroke="#666"
                  fontSize={11}
                  angle={-25}
                  textAnchor="end"
                  interval={0}
                  height={70}
                />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip
                  contentStyle={{ fontSize: 12 }}
                  formatter={(v: number) => v.toLocaleString()}
                />
                <Legend />
                <Bar dataKey="Allocated" fill="#3a5a78" />
                <Bar dataKey="Permitted" fill="#a1362b" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-4">Shortfall table</h2>
          <div className="overflow-x-auto rounded-sm border border-border">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/40 text-left small-caps text-xs text-muted-foreground">
                <tr>
                  <th className="p-2">County</th>
                  <th className="p-2 text-right">RHNA (2023–2031)</th>
                  <th className="p-2 text-right">Permits issued</th>
                  <th className="p-2 text-right">Progress</th>
                  <th className="p-2 text-right">Remaining</th>
                  <th className="p-2">Source</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const pct = (r.permitted / r.allocated) * 100;
                  return (
                    <tr key={r.county} className="border-t border-border">
                      <td className="p-2 font-serif">{r.county}</td>
                      <td className="p-2 text-right font-mono">{r.allocated.toLocaleString()}</td>
                      <td className="p-2 text-right font-mono">{r.permitted.toLocaleString()}</td>
                      <td className="p-2 text-right font-mono">{pct.toFixed(1)}%</td>
                      <td className="p-2 text-right font-mono">
                        {(r.allocated - r.permitted).toLocaleString()}
                      </td>
                      <td className="p-2">
                        <a
                          href={r.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brick hover:underline"
                        >
                          HCD APR ↗
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <SourcesList
          sources={[
            {
              n: 1,
              label: "Regional Housing Needs Allocation (RHNA)",
              url: "https://abag.ca.gov/our-work/housing/rhna-regional-housing-needs-allocation",
              publisher: "ABAG / MTC",
            },
            {
              n: 2,
              label: "Annual Progress Reports (APR) dashboard",
              url: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports",
              publisher: "California HCD",
            },
            {
              n: 3,
              label: "Housing Element Sites Inventory data",
              url: "https://www.hcd.ca.gov/planning-and-community-development/housing-elements",
              publisher: "California HCD",
            },
          ]}
        >
          RHNA covers all income levels; permit counts reflect all units permitted regardless of
          affordability.
        </SourcesList>
      </div>
    </>
  );
}

function Stat({ label, value, cite }: { label: string; value: string; cite: number }) {
  return (
    <div className="catalog-card">
      <div className="small-caps text-xs text-brick">{label}</div>
      <div className="mt-2 font-serif text-3xl font-semibold text-foreground">
        {value}
        <Cite n={cite} />
      </div>
    </div>
  );
}
