import { createFileRoute } from "@tanstack/react-router";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { Cite, SourcesList } from "@/components/cite";
import {
  PIT_COUNTS,
  PIT_COUNTIES,
  PIT_YEARS,
  pitByYear,
  pitLatestByCounty,
  pitRegionalTotal,
} from "@/lib/data/pit-counts";

export const Route = createFileRoute("/counts")({
  head: () => ({
    meta: [
      { title: "PIT Counts by County · BAHEC" },
      {
        name: "description",
        content:
          "Point-in-Time homeless counts for the nine Bay Area counties, 2017–2024, with sheltered/unsheltered breakdowns and links to every source.",
      },
      { property: "og:title", content: "PIT Counts by County · BAHEC" },
      {
        property: "og:description",
        content:
          "Nine-county Bay Area Point-in-Time homeless counts, 2017–2024, sourced to HUD CoC data.",
      },
    ],
  }),
  component: CountsPage,
});

const COUNTY_COLORS: Record<string, string> = {
  "San Francisco": "#a1362b",
  Alameda: "#3a5a78",
  "Santa Clara": "#c47a3d",
  "San Mateo": "#5d8a5e",
  "Contra Costa": "#8b5a83",
  Marin: "#7a6a4a",
  Sonoma: "#4a7a8b",
  Napa: "#a8955a",
  Solano: "#6a4a5a",
};

function CountsPage() {
  const [visible, setVisible] = useState<Set<string>>(new Set(PIT_COUNTIES));
  const chartData = useMemo(() => pitByYear(), []);
  const latest = useMemo(() => pitLatestByCounty(), []);
  const latestYear = Math.max(...PIT_YEARS);
  const first = Math.min(...PIT_YEARS);
  const regionalLatest = pitRegionalTotal(latestYear);
  const regionalFirst = pitRegionalTotal(first);
  const pctChange = (
    ((regionalLatest.total - regionalFirst.total) / regionalFirst.total) *
    100
  ).toFixed(1);

  const toggle = (c: string) => {
    const next = new Set(visible);
    if (next.has(c)) next.delete(c);
    else next.add(c);
    setVisible(next);
  };

  return (
    <>
      <PageHeader
        eyebrow="Point-in-Time counts"
        title="PIT counts by county, 2017–2024"
        lede="HUD requires each Continuum of Care to count sheltered and unsheltered people on a single night. Numbers here come from the county PIT reports linked below."
      />
      <div className="mx-auto max-w-7xl px-6 py-10 space-y-12">
        {/* Regional headline */}
        <section className="grid gap-4 sm:grid-cols-3">
          <Stat
            label={`Regional total (${latestYear})`}
            value={regionalLatest.total.toLocaleString()}
            cite={1}
          />
          <Stat label={`Change since ${first}`} value={`${pctChange}%`} cite={1} />
          <Stat
            label={`Unsheltered share (${latestYear})`}
            value={`${((regionalLatest.unsheltered / regionalLatest.total) * 100).toFixed(0)}%`}
            cite={1}
          />
        </section>

        {/* Line chart */}
        <section>
          <h2 className="font-serif text-2xl mb-2">Total PIT by county</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Toggle counties by clicking the legend. Y-axis is total people counted in each county on
            a single January night.
            <Cite n={1} />
          </p>
          <div className="rounded-sm border border-border bg-background p-4">
            <ResponsiveContainer width="100%" height={380}>
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e0d6" />
                <XAxis dataKey="year" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ fontSize: 12, fontFamily: "ui-monospace" }} />
                {PIT_COUNTIES.map((c) =>
                  visible.has(c) ? (
                    <Line
                      key={c}
                      type="monotone"
                      dataKey={c}
                      stroke={COUNTY_COLORS[c]}
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                  ) : null,
                )}
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-3 flex flex-wrap gap-2">
              {PIT_COUNTIES.map((c) => {
                const on = visible.has(c);
                return (
                  <button
                    key={c}
                    onClick={() => toggle(c)}
                    className={`flex items-center gap-1.5 rounded-sm border px-2 py-1 text-xs ${on ? "border-border bg-background text-foreground" : "border-border/50 bg-muted/40 text-muted-foreground line-through"}`}
                  >
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: COUNTY_COLORS[c] }}
                    />
                    {c}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Latest year bar chart sheltered/unsheltered */}
        <section>
          <h2 className="font-serif text-2xl mb-2">Sheltered vs unsheltered, {latestYear}</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Across the nine counties,{" "}
            {((regionalLatest.unsheltered / regionalLatest.total) * 100).toFixed(0)}% of people
            counted in {latestYear} were unsheltered.
            <Cite n={1} />
          </p>
          <p className="mb-4 text-xs text-muted-foreground">
            Some published county totals include category definitions that do not always equal
            sheltered plus unsheltered subtotals.
          </p>
          <div className="rounded-sm border border-border bg-background p-4">
            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={latest} margin={{ top: 10, right: 20, left: 0, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e0d6" />
                <XAxis
                  dataKey="county"
                  stroke="#666"
                  fontSize={11}
                  angle={-25}
                  textAnchor="end"
                  interval={0}
                  height={60}
                />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ fontSize: 12 }} />
                <Legend />
                <Bar dataKey="sheltered" stackId="a" fill="#3a5a78" name="Sheltered" />
                <Bar dataKey="unsheltered" stackId="a" fill="#a1362b" name="Unsheltered" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Table */}
        <section>
          <h2 className="font-serif text-2xl mb-4">All counted PIT observations</h2>
          <div className="overflow-x-auto rounded-sm border border-border">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/40 text-left small-caps text-xs text-muted-foreground">
                <tr>
                  <th className="p-2">Year</th>
                  <th className="p-2">County</th>
                  <th className="p-2 text-right">Sheltered</th>
                  <th className="p-2 text-right">Unsheltered</th>
                  <th className="p-2 text-right">Total</th>
                  <th className="p-2">Source</th>
                </tr>
              </thead>
              <tbody>
                {PIT_COUNTS.slice()
                  .sort((a, b) => b.year - a.year || a.county.localeCompare(b.county))
                  .map((r) => (
                    <tr key={`${r.county}-${r.year}`} className="border-t border-border">
                      <td className="p-2 font-mono">{r.year}</td>
                      <td className="p-2">{r.county}</td>
                      <td className="p-2 text-right font-mono">{r.sheltered.toLocaleString()}</td>
                      <td className="p-2 text-right font-mono">{r.unsheltered.toLocaleString()}</td>
                      <td className="p-2 text-right font-mono font-semibold">
                        {r.total.toLocaleString()}
                      </td>
                      <td className="p-2">
                        <a
                          href={r.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brick hover:underline"
                        >
                          County PIT ↗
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
              label: "HUD CoC Point-in-Time and Housing Inventory Count dashboards",
              url: "https://www.huduser.gov/portal/datasets/ahar.html",
              publisher: "HUD USER",
            },
            {
              n: 2,
              label: "San Francisco PIT count landing page",
              url: "https://www.sf.gov/san-francisco-point-time-pit-count",
              publisher: "City & County of San Francisco",
            },
            {
              n: 3,
              label: "Alameda County PIT count reports",
              url: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/",
              publisher: "Alameda County Health",
            },
            {
              n: 4,
              label: "Santa Clara County Homeless Census",
              url: "https://www.sccgov.org/sites/osh/HomelessCensus/Pages/HomelessCensus.aspx",
              publisher: "Santa Clara County OSH",
            },
            {
              n: 5,
              label: "San Mateo One-Day Homeless Count",
              url: "https://www.smcgov.org/hsa/one-day-homeless-count",
              publisher: "San Mateo County HSA",
            },
            {
              n: 6,
              label: "Contra Costa H3 PIT dashboard",
              url: "https://cchealth.org/h3/coc/pit.php",
              publisher: "Contra Costa Health",
            },
            {
              n: 7,
              label: "Marin County PIT count",
              url: "https://www.marinhhs.org/point-time-count",
              publisher: "Marin HHS",
            },
            {
              n: 8,
              label: "Sonoma County PIT count",
              url: "https://sonomacounty.ca.gov/health-and-human-services/human-services/about-us/departmental-operations/homelessness-services/point-in-time-count",
              publisher: "Sonoma County",
            },
            {
              n: 9,
              label: "Napa County PIT count",
              url: "https://www.countyofnapa.org/1907/Point-In-Time-Count",
              publisher: "County of Napa",
            },
            {
              n: 10,
              label: "Solano County CoC data",
              url: "https://www.solanocounty.com/depts/hss/coc.asp",
              publisher: "Solano County HSS",
            },
          ]}
        >
          PIT counts are single-night estimates and undercount unsheltered populations. Compare
          across years with that caveat in mind.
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
