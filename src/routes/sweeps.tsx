import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { SWEEPS } from "@/lib/data/sweeps";

export const Route = createFileRoute("/sweeps")({
  head: () => ({
    meta: [
      { title: "Encampment Sweeps Tracker · BAHEC" },
      {
        name: "description",
        content:
          "Chronological record of major Bay Area encampment resolutions, with dates, agencies involved, displaced counts, and news links.",
      },
      { property: "og:title", content: "Encampment Sweeps Tracker · BAHEC" },
      {
        property: "og:description",
        content:
          "A dated, source-linked record of major SF, Oakland, and San Jose encampment resolutions.",
      },
    ],
  }),
  component: SweepsPage,
});

function SweepsPage() {
  const [city, setCity] = useState("");
  const cities = Array.from(new Set(SWEEPS.map((s) => s.city))).sort();
  const filtered = useMemo(
    () =>
      SWEEPS.filter((s) => (city ? s.city === city : true)).sort((a, b) =>
        b.date.localeCompare(a.date),
      ),
    [city],
  );
  const byYear = new Map<string, typeof SWEEPS>();
  for (const s of filtered) {
    const y = s.date.slice(0, 4);
    if (!byYear.has(y)) byYear.set(y, []);
    byYear.get(y)!.push(s);
  }
  const totalDisplaced = filtered.reduce((a, s) => a + (s.displaced ?? 0), 0);

  return (
    <>
      <PageHeader
        eyebrow="Encampment sweeps tracker"
        title="Major Bay Area encampment resolutions"
        lede="Each entry lists date, location, agencies involved, reported displaced count, and at least one primary news or court source. Displaced counts reflect what the linked source published."
      />
      <div className="mx-auto max-w-7xl px-6 py-10 space-y-10">
        <aside className="border-l-4 border-brick bg-brick-soft/40 p-4 text-sm">
          <div className="small-caps mb-1 text-xs text-brick">Live 311 context · Oakland</div>
          <p className="max-w-3xl leading-relaxed text-foreground/90">
            Oakland residents file encampment reports through OAK 311 (SeeClickFix). BAHEC indexes
            those reports live alongside this sweeps log so the enforcement record and the complaint
            record can be read together.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs">
            <Link
              to="/oak-311"
              className="rounded-sm border border-border bg-background px-2 py-1 font-semibold text-brick hover:border-brick"
            >
              Open live 311 feed →
            </Link>
            <a
              href="https://oaklandstreets.live"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-border bg-background px-2 py-1 text-brick hover:border-brick"
            >
              oaklandstreets.live ↗
            </a>
          </div>
        </aside>
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="catalog-card">
            <div className="small-caps text-xs text-brick">Entries shown</div>
            <div className="mt-2 font-serif text-3xl font-semibold">{filtered.length}</div>
          </div>
          <div className="catalog-card">
            <div className="small-caps text-xs text-brick">Reported displaced</div>
            <div className="mt-2 font-serif text-3xl font-semibold">
              {totalDisplaced.toLocaleString()}+
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              Only where the source reported a figure.
            </div>
          </div>
          <div className="catalog-card">
            <label className="small-caps text-xs text-brick" htmlFor="city">
              Filter by city
            </label>
            <select
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-2 w-full rounded-sm border border-border bg-background px-2 py-1.5 text-sm"
            >
              <option value="">All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </section>

        {Array.from(byYear.entries()).map(([year, list]) => (
          <section key={year}>
            <h2 className="font-serif text-2xl mb-4 border-b border-border pb-2">{year}</h2>
            <ol className="space-y-6">
              {list.map((s) => (
                <li key={s.id} className="catalog-card">
                  <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-mono text-sm text-brick">{s.date}</span>
                    <span className="font-serif text-lg font-semibold">{s.location}</span>
                    <span className="ml-auto text-xs uppercase tracking-wider text-muted-foreground">
                      {s.city}, {s.county} County
                    </span>
                  </header>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">{s.summary}</p>
                  <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                    <div>
                      <span className="small-caps text-muted-foreground">Agencies · </span>
                      <span>{s.agencies.join(", ")}</span>
                    </div>
                    {s.displaced !== undefined && (
                      <div>
                        <span className="small-caps text-muted-foreground">
                          Reported displaced ·{" "}
                        </span>
                        <span className="font-mono">{s.displaced.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
                    {s.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm border border-border px-2 py-1 text-xs text-brick hover:border-brick"
                      >
                        {l.outlet}: {l.label} ↗
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}
