import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PageHeader, MethodCallout } from "@/components/editorial";
import { SourcesList } from "@/components/cite";
import { getOak311Encampments } from "@/lib/oak311.functions";
import {
  countsByWeek,
  medianAgeDays,
  openReports,
  openedSince,
  type Oak311Status,
} from "@/lib/data/oak311";

const oak311QueryOptions = queryOptions({
  queryKey: ["oak311", "encampments"],
  queryFn: () => getOak311Encampments(),
  staleTime: 15 * 60 * 1000,
});

export const Route = createFileRoute("/oak-311")({
  head: () => ({
    meta: [
      { title: "OAK 311 research feed · Bay Evidence" },
      {
        name: "description",
        content:
          "Recent Oakland OAK 311 encampment-related service requests for aggregate research, with generalized locations and reduced coordinate precision.",
      },
      { property: "og:title", content: "OAK 311 research feed · Bay Evidence" },
      {
        property: "og:description",
        content:
          "Encampment-related Oakland 311 reports indexed for trend and backlog research alongside audits, PIT counts, and journalism.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(oak311QueryOptions),
  component: Oak311Page,
});

type StatusFilter = "all" | Oak311Status;
type WindowDays = 7 | 30 | 90;

function Oak311Page() {
  const { data } = useSuspenseQuery(oak311QueryOptions);
  const [status, setStatus] = useState<StatusFilter>("all");
  const [days, setDays] = useState<WindowDays>(30);

  const reports = data.reports;
  const open = useMemo(() => openReports(reports), [reports]);
  const recent = useMemo(() => openedSince(reports, days), [reports, days]);
  const openLast7 = useMemo(() => openedSince(reports, 7), [reports]);
  const median = useMemo(() => medianAgeDays(open), [open]);
  const weekly = useMemo(() => countsByWeek(reports, 26), [reports]);

  const table = useMemo(() => {
    const list = status === "all" ? reports : reports.filter((report) => report.status === status);
    return [...list].sort((a, b) => b.openedAt.localeCompare(a.openedAt)).slice(0, 50);
  }, [reports, status]);

  const fetchedAt = new Date(data.fetchedAt);

  return (
    <>
      <PageHeader
        eyebrow="Oakland · public-service-request research"
        title="Encampment-related OAK 311 reports"
        lede="Recent service requests drawn from Oakland's public SeeClickFix feed and cached for 15 minutes. Bay Evidence reduces location precision because this surface is for aggregate trend and backlog research—not person-level tracking."
      />

      <div className="mx-auto max-w-7xl px-6 py-10 space-y-10">
        {data.error && (
          <MethodCallout title="Live feed unavailable">
            {data.error} Historical OAK 311 evidence and other Bay Evidence records are not affected.
          </MethodCallout>
        )}

        <section className="civic-signal-panel grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="evidence-stamp">PUBLIC FEED · PRIVACY REDUCED</div>
            <h2 className="mt-3 font-serif text-2xl">Research geography, not vulnerable-person tracking</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              Street numbers and unit-level suffixes are removed from displayed locations, and coordinates returned to the client are reduced to neighborhood/corridor precision. The original source link remains available for source verification.
            </p>
          </div>
          <div className="data-currency-stamp">
            <span>◐</span>
            <span>Feed cached 15 minutes · bounded to the 500 most recent Oakland issues before topic filtering · upstream response schema validated</span>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Open right now" value={open.length.toLocaleString()} sub="open + acknowledged" />
          <StatCard label="Opened last 7 days" value={openLast7.length.toLocaleString()} sub="new reports filed" />
          <StatCard label="Median age of open" value={`${median.toFixed(0)}d`} sub="days since filed" />
          <StatCard label="Indexed reports" value={reports.length.toLocaleString()} sub={`fetched ${fetchedAt.toLocaleString()}`} />
        </section>

        <section>
          <h2 className="mb-4 border-b border-border pb-2 font-serif text-2xl">New reports per week — last 26 weeks</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer>
              <BarChart data={weekly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="weekStart" tick={{ fontSize: 11 }} tickFormatter={(value: string) => value.slice(5)} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", fontSize: 12 }}
                  labelFormatter={(value) => `Week of ${value}`}
                />
                <Bar dataKey="count" fill="hsl(var(--brick))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Counts encampment-related reports by the Monday of the week they were opened. Latest bucket includes the current partial week.
          </p>
        </section>

        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-2">
            <h2 className="font-serif text-2xl">Most recent reports</h2>
            <div className="flex flex-wrap gap-4">
              <FilterGroup
                label="Status"
                value={status}
                onChange={(value) => setStatus(value as StatusFilter)}
                options={[["all", "All"], ["open", "Open"], ["acknowledged", "Acknowledged"], ["closed", "Closed"]]}
              />
              <FilterGroup
                label="Recent-count window"
                value={String(days)}
                onChange={(value) => setDays(Number(value) as WindowDays)}
                options={[["7", "7d"], ["30", "30d"], ["90", "90d"]]}
              />
            </div>
          </div>
          <p className="mb-4 text-xs text-muted-foreground">
            Showing the 50 most recent encampment-related reports matching the status filter. Reports opened in the last {days} days: {recent.length.toLocaleString()}.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">Most recent privacy-reduced Oakland encampment-related OAK 311 reports</caption>
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th scope="col" className="py-2 pr-4">Opened</th>
                  <th scope="col" className="py-2 pr-4">Status</th>
                  <th scope="col" className="py-2 pr-4">Type</th>
                  <th scope="col" className="py-2 pr-4">Generalized location</th>
                  <th scope="col" className="py-2 pr-4">Summary</th>
                  <th scope="col" className="py-2 pr-4"><span className="sr-only">Source</span></th>
                </tr>
              </thead>
              <tbody>
                {table.map((report) => (
                  <tr key={report.id} className="border-b border-border/60 align-top">
                    <td className="py-2 pr-4 font-mono text-xs">{report.openedAt.slice(0, 10)}</td>
                    <td className="py-2 pr-4"><StatusBadge status={report.status} /></td>
                    <td className="py-2 pr-4 text-xs">{report.requestType}</td>
                    <td className="py-2 pr-4 text-xs text-foreground/80">{report.address}</td>
                    <td className="py-2 pr-4 text-xs text-foreground/80">{report.summary}</td>
                    <td className="whitespace-nowrap py-2 pr-4">
                      <a href={report.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-brick hover:underline">Source ↗</a>
                    </td>
                  </tr>
                ))}
                {table.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-sm text-muted-foreground">No reports match the current filter.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rule-top pt-8">
          <h2 className="mb-3 font-serif text-2xl">Related civic-intelligence surface</h2>
          <p className="max-w-3xl text-sm text-foreground/85">
            Operational reporting, field coordination, and neighborhood-scale civic response belong on <strong>oaklandstreets.live</strong> (STREETS ESN by Pure Street). Bay Evidence studies the public data and systems around those conditions.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a href="https://oaklandstreets.live" target="_blank" rel="noopener noreferrer" className="signal-button-secondary">oaklandstreets.live ↗</a>
            <a href="https://seeclickfix.com/oakland" target="_blank" rel="noopener noreferrer" className="signal-button-secondary">SeeClickFix · Oakland ↗</a>
            <a href="https://www.oaklandca.gov/services/oak-311" target="_blank" rel="noopener noreferrer" className="signal-button-secondary">OAK 311 · City of Oakland ↗</a>
          </div>
        </section>

        <SourcesList
          sources={[
            {
              n: 1,
              label: "SeeClickFix public issues API — Oakland (place_url=oakland)",
              url: "https://seeclickfix.com/api/v2/issues?place_url=oakland",
              publisher: "SeeClickFix / OAK 311",
            },
            {
              n: 2,
              label: "OAK 311 — City of Oakland service request portal",
              url: "https://www.oaklandca.gov/services/oak-311",
              publisher: "City of Oakland",
            },
          ]}
        />
      </div>
    </>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="border border-border bg-card p-4">
      <div className="small-caps text-xs text-muted-foreground">{label}</div>
      <div className="metric-figure mt-1 text-3xl">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}

function FilterGroup({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: [string, string][] }) {
  return (
    <label className="block text-xs">
      <span className="small-caps text-muted-foreground">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="evidence-input mt-1 min-w-32 text-sm">
        {options.map(([optionValue, optionLabel]) => <option key={optionValue} value={optionValue}>{optionLabel}</option>)}
      </select>
    </label>
  );
}

function StatusBadge({ status }: { status: Oak311Status }) {
  const glyph = status === "closed" ? "●" : status === "acknowledged" ? "◐" : "○";
  return <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-muted-foreground"><span aria-hidden="true">{glyph}</span>{status}</span>;
}
