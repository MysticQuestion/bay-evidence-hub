import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useMemo, useState } from "react";

import { Cite, SourcesList } from "@/components/cite";
import { PageHeader } from "@/components/editorial";
import {
  HUD_AHAR_2024_URL,
  HUD_PIT_WORKBOOK_URL,
  PIT_COC_NAMES,
  PIT_COUNTIES,
  PIT_COUNTS,
  PIT_YEARS,
  pitByYear,
  pitLatestByCounty,
  pitRegionalTotal,
} from "@/lib/data/pit-counts";

export const Route = createFileRoute("/counts")({
  head: () => ({
    meta: [
      { title: "Bay Area PIT Counts by CoC · Bay Evidence" },
      {
        name: "description",
        content:
          "Standardized 2017–2024 Point-in-Time homelessness estimates for nine Bay Area Continuums of Care, extracted directly from HUD's federal CoC workbook.",
      },
      { property: "og:title", content: "Bay Area PIT Counts by CoC · Bay Evidence" },
      {
        property: "og:description",
        content:
          "A reconciled federal comparison series for nine Bay Area Continuums of Care, with sheltered, unsheltered, total, and count-coverage fields.",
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
  const firstYear = Math.min(...PIT_YEARS);
  const regionalLatest = pitRegionalTotal(latestYear);
  const regionalFirst = pitRegionalTotal(firstYear);
  const pctChange = (
    ((regionalLatest.total - regionalFirst.total) / regionalFirst.total) *
    100
  ).toFixed(1);
  const latestIncludesShelteredOnly = latest.some(
    (row) => row.countType === "Sheltered-Only Count",
  );

  const toggle = (county: string) => {
    const next = new Set(visible);
    if (next.has(county)) next.delete(county);
    else next.add(county);
    setVisible(next);
  };

  return (
    <>
      <PageHeader
        eyebrow="Point-in-Time estimates"
        title="PIT counts by Bay Area Continuum of Care, 2017–2024"
        lede="This reconciled comparison series comes exclusively from HUD's federal CoC workbook. County names are reader-facing labels for the underlying Continuum of Care geographies; local county reports are not combined into these figures."
      />

      <div className="mx-auto max-w-7xl space-y-12 px-6 py-10">
        <section
          aria-labelledby="method-note-title"
          className="border-l-4 border-[var(--stone-olive-dark)] bg-[var(--stone-paper-light)] p-5"
        >
          <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
            Reconciliation note
          </div>
          <h2 id="method-note-title" className="mt-2 font-serif text-2xl">
            One federal series, one reporting geography
          </h2>
          <p className="mt-3 max-w-5xl text-sm leading-relaxed text-foreground/80">
            The previous table paired some locally published sheltered and unsheltered
            components with HUD CoC totals. That produced false arithmetic discrepancies
            because the values did not always share the same geography, shelter categories,
            or reporting convention. Every observation below now uses HUD's official CoC
            fields: emergency shelter, transitional housing, Safe Haven, sheltered total,
            unsheltered, and overall total.<Cite n={1} />
          </p>
          {latestIncludesShelteredOnly ? (
            <p className="mt-3 max-w-5xl text-sm font-semibold leading-relaxed text-brick">
              HUD labels CA-500 (San Jose/Santa Clara) in 2024 as a “Sheltered-Only
              Count.” The workbook carries an unsheltered estimate and overall total, but
              that value must not be interpreted as a newly enumerated full unsheltered
              count.
            </p>
          ) : null}
        </section>

        <section className="grid gap-4 sm:grid-cols-3" aria-label="Regional summary">
          <Stat
            label={`Selected CoC total (${latestYear})`}
            value={regionalLatest.total.toLocaleString()}
            cite={1}
          />
          <Stat label={`Change since ${firstYear}`} value={`${pctChange}%`} cite={1} />
          <Stat
            label={`Unsheltered share (${latestYear})`}
            value={`${((regionalLatest.unsheltered / regionalLatest.total) * 100).toFixed(0)}%`}
            cite={1}
          />
        </section>

        <section>
          <h2 className="mb-2 font-serif text-2xl">Total PIT estimate by selected CoC</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Toggle geographies using the controls below. The vertical axis shows HUD's
            overall PIT estimate for each federal CoC reporting geography.<Cite n={1} />
          </p>
          <div className="rounded-sm border border-border bg-background p-4">
            <ResponsiveContainer width="100%" height={380}>
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e0d6" />
                <XAxis dataKey="year" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ fontSize: 12, fontFamily: "ui-monospace" }} />
                {PIT_COUNTIES.map((county) =>
                  visible.has(county) ? (
                    <Line
                      key={county}
                      type="monotone"
                      dataKey={county}
                      stroke={COUNTY_COLORS[county]}
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                  ) : null,
                )}
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-3 flex flex-wrap gap-2" aria-label="Toggle CoC series">
              {PIT_COUNTIES.map((county) => {
                const on = visible.has(county);
                return (
                  <button
                    key={county}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(county)}
                    className={`flex items-center gap-1.5 rounded-sm border px-2 py-1 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      on
                        ? "border-border bg-background text-foreground"
                        : "border-border/50 bg-muted/40 text-muted-foreground line-through"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: COUNTY_COLORS[county] }}
                    />
                    {county}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-2xl">
            Sheltered and unsheltered fields, {latestYear}
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Across the nine selected CoCs, HUD's workbook classifies{" "}
            {((regionalLatest.unsheltered / regionalLatest.total) * 100).toFixed(0)}% of
            the {latestYear} estimate as unsheltered. CA-500's count-coverage limitation
            is disclosed above and in the table.<Cite n={1} />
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

        <section>
          <h2 className="mb-2 font-serif text-2xl">All standardized observations</h2>
          <p className="mb-4 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            “Sheltered” is HUD's sum of emergency shelter, transitional housing, and
            Safe Haven. The source links open the corresponding HUD CoC Population and
            Subpopulation report.
          </p>
          <div className="overflow-x-auto rounded-sm border border-border">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/40 text-left text-xs text-muted-foreground small-caps">
                <tr>
                  <th className="p-2">Year</th>
                  <th className="p-2">Reader label</th>
                  <th className="p-2">HUD CoC</th>
                  <th className="p-2">Count coverage</th>
                  <th className="p-2 text-right">ES</th>
                  <th className="p-2 text-right">TH</th>
                  <th className="p-2 text-right">SH</th>
                  <th className="p-2 text-right">Sheltered</th>
                  <th className="p-2 text-right">Unsheltered</th>
                  <th className="p-2 text-right">Total</th>
                  <th className="p-2">Source</th>
                </tr>
              </thead>
              <tbody>
                {PIT_COUNTS.slice()
                  .sort((a, b) => b.year - a.year || a.county.localeCompare(b.county))
                  .map((row) => (
                    <tr key={`${row.cocCode}-${row.year}`} className="border-t border-border">
                      <td className="p-2 font-mono">{row.year}</td>
                      <td className="p-2">{row.county}</td>
                      <td className="min-w-60 p-2">
                        <div className="font-mono text-xs">{row.cocCode}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {PIT_COC_NAMES[row.cocCode]}
                        </div>
                      </td>
                      <td className="min-w-44 p-2 text-xs">
                        <span
                          className={
                            row.countType === "Sheltered-Only Count"
                              ? "font-semibold text-brick"
                              : "text-foreground/80"
                          }
                        >
                          {row.countType}
                        </span>
                      </td>
                      <td className="p-2 text-right font-mono">
                        {row.emergencyShelter.toLocaleString()}
                      </td>
                      <td className="p-2 text-right font-mono">
                        {row.transitionalHousing.toLocaleString()}
                      </td>
                      <td className="p-2 text-right font-mono">
                        {row.safeHaven.toLocaleString()}
                      </td>
                      <td className="p-2 text-right font-mono">
                        {row.sheltered.toLocaleString()}
                      </td>
                      <td className="p-2 text-right font-mono">
                        {row.unsheltered.toLocaleString()}
                      </td>
                      <td className="p-2 text-right font-mono font-semibold">
                        {row.total.toLocaleString()}
                      </td>
                      <td className="p-2">
                        <a
                          href={row.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="whitespace-nowrap text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
                        >
                          HUD CoC report ↗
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
              label: "2007–2024 Point-in-Time Estimates by Continuum of Care",
              url: HUD_PIT_WORKBOOK_URL,
              publisher: "U.S. Department of Housing and Urban Development",
            },
            {
              n: 2,
              label: "2024 AHAR Part 1: PIT Estimates of Homelessness",
              url: HUD_AHAR_2024_URL,
              publisher: "HUD USER",
            },
          ]}
        >
          All plotted and tabulated values come from HUD's federal CoC workbook. PIT
          estimates describe one night, are affected by local enumeration methods, and
          should not be interpreted as annual incidence or the number of people served
          during a year. Local county reports remain important contextual sources but may
          use different labels, geographies, or revised figures.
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
