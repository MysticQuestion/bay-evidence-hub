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
import { EvidenceBadgeExplicit } from "@/components/evidence-badge";

const oak311QueryOptions = queryOptions({
  queryKey: ["oak311", "encampments"],
  queryFn: () => getOak311Encampments(),
  staleTime: 15 * 60 * 1000,
});

export const Route = createFileRoute("/oak-311")({
  head: () => ({
    meta: [
      { title: "Live 311 — Oakland encampment reports · BAHEC" },
      {
        name: "description",
        content:
          "Live and recent Oakland OAK 311 illegal-encampment service requests, pulled from the SeeClickFix public API. Counts, backlog, and a table of the latest reports.",
      },
      { property: "og:title", content: "Live 311 — Oakland encampment reports · BAHEC" },
      {
        property: "og:description",
        content:
          "Live encampment-related 311 reports for Oakland, indexed alongside audits, PIT counts, and journalism.",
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
    const list = status === "all" ? reports : reports.filter((r) => r.status === status);
    return [...list].sort((a, b) => b.openedAt.localeCompare(a.openedAt)).slice(0, 50);
  }, [reports, status]);

  const fetchedAt = new Date(data.fetchedAt);

  return (
    <>
      <PageHeader
        eyebrow="Live · Oakland OAK 311"
        title="Encampment-related 311 reports in Oakland"
        lede="Live and recent illegal-encampment service requests filed through Oakland's OAK 311 system (powered by SeeClickFix). Cached for 15 minutes at the edge; refreshed on the next request."
      />

      <div className="mx-auto max-w-7xl px-6 py-10 space-y-10">
        {data.error && (
          <MethodCallout title="Live feed unavailable">
            The SeeClickFix API request failed on the last fetch: {data.error}. Historical
            data from the OAK 311 dataset on data.oaklandca.gov (see sources below) is not
            affected.
          </MethodCallout>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Open right now"
            value={open.length.toLocaleString()}
            sub="open + acknowledged"
          />
          <StatCard
            label="Opened last 7 days"
            value={openLast7.length.toLocaleString()}
            sub="new reports filed"
          />
          <StatCard
            label="Median age of open"
            value={`${median.toFixed(0)}d`}
            sub="days since filed"
          />
          <StatCard
            label="Indexed reports"
            value={reports.length.toLocaleString()}
            sub={`fetched ${fetchedAt.toLocaleString()}`}
          />
          <div className="sm:col-span-2 lg:col-span-4 flex items-center gap-2 text-[11px] text-muted-foreground">
            <EvidenceBadgeExplicit tier="B" freshness="CURRENT" quality="PARTIALLY_SUBSTANTIATED" />
            <span>Live Oakland OAK 311 via SeeClickFix public API · 311 reports are self-filed; encampment classification is reporter-assigned, not field-verified</span>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-4 border-b border-border pb-2">
            New reports per week — last 26 weeks
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer>
              <BarChart data={weekly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="weekStart"
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v: string) => v.slice(5)}
                />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", fontSize: 12 }}
                  labelFormatter={(v) => `Week of ${v}`}
                />
                <Bar dataKey="count" fill="hsl(var(--brick))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Counts encampment-related reports by the Monday of the week they were opened.
            Latest bucket includes the current partial week.
          </p>
        </section>

        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-2">
            <h2 className="font-serif text-2xl">Most recent reports</h2>
            <div className="flex flex-wrap gap-4">
              <FilterGroup
                label="Status"
                value={status}
                onChange={(v) => setStatus(v as StatusFilter)}
                options={[
                  ["all", "All"],
                  ["open", "Open"],
                  ["acknowledged", "Acknowledged"],
                  ["closed", "Closed"],
                ]}
              />
              <FilterGroup
                label="Recent-count window"
                value={String(days)}
                onChange={(v) => setDays(Number(v) as WindowDays)}
                options={[
                  ["7", "7d"],
                  ["30", "30d"],
                  ["90", "90d"],
                ]}
              />
            </div>
          </div>
          <p className="mb-4 text-xs text-muted-foreground">
            Showing the 50 most recent encampment-related reports matching the status
            filter. Reports opened in the last {days} days: {recent.length.toLocaleString()}.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-2 pr-4">Opened</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Type</th>
                  <th className="py-2 pr-4">Address</th>
                  <th className="py-2 pr-4">Summary</th>
                  <th className="py-2 pr-4"></th>
                </tr>
              </thead>
              <tbody>
                {table.map((r) => (
                  <tr key={r.id} className="border-b border-border/60 align-top">
                    <td className="py-2 pr-4 font-mono text-xs">{r.openedAt.slice(0, 10)}</td>
                    <td className="py-2 pr-4">
                      <StatusBadge status={r.status} />
                    </td>
                    <td className="py-2 pr-4 text-xs">{r.requestType}</td>
                    <td className="py-2 pr-4 text-xs text-foreground/80">{r.address}</td>
                    <td className="py-2 pr-4 text-xs text-foreground/80">{r.summary}</td>
                    <td className="py-2 pr-4 whitespace-nowrap">
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-brick hover:underline"
                      >
                        SeeClickFix ↗
                      </a>
                    </td>
                  </tr>
                ))}
                {table.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-sm text-muted-foreground">
                      No reports match the current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rule-top pt-8">
          <h2 className="font-serif text-2xl mb-3">Related civic-intelligence surface</h2>
          <p className="max-w-3xl text-sm text-foreground/85">
            Report submission, live map, and operational routing for Oakland's streets and
            encampments happens on <strong>oaklandstreets.live</strong> (STREETS ESN by Pure
            Street), a companion project. BAHEC indexes what the underlying data shows;
            oaklandstreets.live is where residents and field teams act on it.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a
              href="https://oaklandstreets.live"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-border px-3 py-2 text-brick hover:border-brick"
            >
              oaklandstreets.live ↗
            </a>
            <a
              href="https://seeclickfix.com/oakland"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-border px-3 py-2 text-brick hover:border-brick"
            >
              SeeClickFix · Oakland ↗
            </a>
            <a
              href="https://www.oaklandca.gov/services/oak-311"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-border px-3 py-2 text-brick hover:border-brick"
            >
              OAK 311 (City of Oakland) ↗
            </a>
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
            {
              n: 3,
              label: "OAK 311 service requests — open data (historical backfill)",
              url: "https://data.oaklandca.gov/",
              publisher: "data.oaklandca.gov (Socrata)",
            },
          ]}
        />
      </div>
    </>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="catalog-card">
      <div className="small-caps text-xs text-brick">{label}</div>
      <div className="mt-2 font-serif text-3xl font-semibold text-foreground">{value}</div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
    </div>
  );
}

function StatusBadge({ status }: { status: Oak311Status }) {
  const map: Record<Oak311Status, string> = {
    open: "bg-brick/15 text-brick",
    acknowledged: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
    closed: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
    archived: "bg-muted text-muted-foreground",
  };
  return (
    <span className={`inline-block rounded-sm px-2 py-0.5 text-[10px] uppercase tracking-wider ${map[status]}`}>
      {status}
    </span>
  );
}

function FilterGroup({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <div>
      <div className="small-caps mb-1 text-[10px] text-brick">{label}</div>
      <div className="flex gap-1">
        {options.map(([v, l]) => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`rounded-sm border px-2 py-1 text-xs ${
              value === v
                ? "border-brick bg-brick text-primary-foreground"
                : "border-border text-muted-foreground hover:border-brick hover:text-brick"
            }`}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}
