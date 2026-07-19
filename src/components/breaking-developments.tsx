import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BREAKING_DEVELOPMENTS, type BreakingDevelopment } from "@/lib/breaking-developments";

const STATUS_LABELS = {
  NEW: "Breaking",
  WATCH: "Watch",
  IMPLEMENTATION: "Implementation",
} as const;

type SortOrder = "newest" | "oldest";

const BAY_COUNTIES = [
  "Alameda",
  "Contra Costa",
  "Marin",
  "Napa",
  "San Francisco",
  "San Mateo",
  "Santa Clara",
  "Solano",
  "Sonoma",
] as const;

function deriveTier(item: BreakingDevelopment): "A" | "B" | "C" {
  const s = item.sourceClass.toLowerCase();
  if (/official|state law|federal|enacted|legislative|public-law|records required/.test(s)) return "A";
  if (/investigative/.test(s)) return "B";
  return "C";
}

function deriveSourceType(item: BreakingDevelopment): string {
  const s = item.sourceClass.toLowerCase();
  if (/state law|federal|enacted|public-law/.test(s)) return "Statute";
  if (/legal|litigation|complaint/.test(s)) return "Legal";
  if (/investigative/.test(s)) return "Investigative";
  if (/broadcast/.test(s)) return "Broadcast";
  if (/business|technology/.test(s)) return "Business";
  if (/journalism/.test(s)) return "Journalism";
  return "Report";
}

function matchesCounty(item: BreakingDevelopment, county: string) {
  if (county === "all") return true;
  return item.geography.toLowerCase().includes(county.toLowerCase());
}

export function BreakingDevelopments() {
  const allItems = useMemo(
    () => [...BREAKING_DEVELOPMENTS].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [],
  );
  const latestUpdatedAt = allItems[0]?.updatedAt ?? "";
  const [activeId, setActiveId] = useState(allItems[0]?.id ?? "");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [county, setCounty] = useState<string>("all");


  const listItems = useMemo(() => {
    const filtered = allItems.filter((i) => matchesCounty(i, county));
    return filtered.sort((a, b) =>
      sortOrder === "newest"
        ? b.updatedAt.localeCompare(a.updatedAt)
        : a.updatedAt.localeCompare(b.updatedAt),
    );
  }, [allItems, sortOrder, county]);

  const active = allItems.find((item) => item.id === activeId) ?? allItems[0];

  if (!active) return null;

  return (
    <section aria-labelledby="breaking-developments-title" className="border-y-2 border-[var(--stone-ink)] bg-[var(--stone-ink)] text-[var(--stone-paper-light)]">
      <style>{`
        @keyframes bay-evidence-ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes bay-evidence-live-dot {
          0%, 100% { opacity: .38; transform: scale(.88); }
          50% { opacity: 1; transform: scale(1.08); }
        }
        .be-ticker-track {
          width: max-content;
          animation: bay-evidence-ticker 34s linear infinite;
          will-change: transform;
        }
        .be-live-dot { animation: bay-evidence-live-dot 1.7s ease-in-out infinite; }
        .be-ticker:hover .be-ticker-track,
        .be-ticker:focus-within .be-ticker-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .be-ticker-track, .be-live-dot { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center gap-3 border-b border-white/25 py-3">
          <span className="be-live-dot h-2.5 w-2.5 rounded-full bg-[#d84d3f]" aria-hidden="true" />
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.19em]">Live Evidence Desk</div>
          <div className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">Updated {formatUpdatedAt(latestUpdatedAt)} · Pacific</div>
        </div>

        <div className="be-ticker overflow-hidden border-b border-white/25 py-3" aria-label="Breaking development headlines">
          <div className="be-ticker-track flex items-center whitespace-nowrap">
            {[...allItems, ...allItems].map((item, index) => (
              <button
                key={`${item.id}-${index}`}
                type="button"
                onClick={() => setActiveId(item.id)}
                className="mx-6 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-white/85 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="font-bold text-[#f0b35a]">{STATUS_LABELS[item.status]}</span>
                <span>{item.title}</span>
                <span className="text-white/35">◆</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-0 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,.55fr)]">
          <article className="border-white/20 py-7 pr-0 lg:border-r lg:pr-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
              <span className="border border-white/35 px-2 py-1 text-[#f0b35a]">{STATUS_LABELS[active.status]}</span>
              <span>{active.geography}</span>
              <span>·</span>
              <span>{active.id}</span>
            </div>

            <h2 id="breaking-developments-title" className="mt-5 max-w-4xl font-serif text-3xl leading-[1.05] md:text-5xl">
              {active.title}
            </h2>
            <p className="mt-5 max-w-4xl font-serif text-lg leading-relaxed text-white/78">{active.summary}</p>

            <div className="mt-7 grid gap-5 border-t border-white/25 pt-5 md:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#f0b35a]">Why it matters</div>
                <p className="mt-2 text-sm leading-relaxed text-white/72">{active.whyItMatters}</p>
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#f0b35a]">What to watch</div>
                <p className="mt-2 text-sm leading-relaxed text-white/72">{active.watch}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
              <span>{active.sourceClass}</span>
              <span>·</span>
              <span>Published {formatDate(active.publishedAt)}</span>
              {active.sourceUrl ? (
                <a href={active.sourceUrl} target="_blank" rel="noopener noreferrer" className="border-b border-white/40 text-white/80 hover:border-white hover:text-white">
                  Open source ↗
                </a>
              ) : null}
            </div>
          </article>

          <aside className="flex min-h-0 flex-col py-7 lg:pl-8" aria-label="Top developments">
            <div className="flex flex-wrap items-center gap-2">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.17em] text-white/55">Top developments</div>
              <Link
                to="/news"
                className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-white/70 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                News archive ↗
              </Link>

            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="be-sort">Sort order</label>
              <select
                id="be-sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="border border-white/25 bg-transparent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <option value="newest" className="bg-[var(--stone-ink)]">Newest first</option>
                <option value="oldest" className="bg-[var(--stone-ink)]">Oldest first</option>
              </select>
              <label className="sr-only" htmlFor="be-county">County filter</label>
              <select
                id="be-county"
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="border border-white/25 bg-transparent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <option value="all" className="bg-[var(--stone-ink)]">All counties</option>
                {BAY_COUNTIES.map((c) => (
                  <option key={c} value={c} className="bg-[var(--stone-ink)]">{c}</option>
                ))}
              </select>
            </div>

            <div className="mt-3 min-h-0 flex-1 overflow-y-auto divide-y divide-white/20 border-y border-white/20 pr-2">
              {listItems.length === 0 ? (
                <div className="py-6 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
                  No developments for this county.
                </div>
              ) : (
                listItems.map((item) => (
                  <DevelopmentButton
                    key={item.id}
                    item={item}
                    active={item.id === active.id}
                    onSelect={setActiveId}
                  />
                ))
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function DevelopmentButton({
  item,
  active,
  onSelect,
}: {
  item: BreakingDevelopment;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  const tier = deriveTier(item);
  const sourceType = deriveSourceType(item);
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      aria-pressed={active}
      title={item.summary}
      className={`group relative grid w-full grid-cols-[2rem_1fr] gap-3 py-4 text-left transition ${active ? "text-white" : "text-white/62 hover:text-white"}`}
    >
      <span className={`font-mono text-xs ${active ? "text-[#f0b35a]" : "text-white/35"}`}>{String(item.rank).padStart(2, "0")}</span>
      <span className="min-w-0">
        <span className="block font-serif text-base leading-snug">{item.title}</span>
        <span className="mt-1 hidden line-clamp-2 text-xs leading-snug text-white/55 group-hover:block group-focus-visible:block">
          {item.summary}
        </span>
        <span className="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em]">
          <span className={`border px-1.5 py-0.5 ${tier === "A" ? "border-[#f0b35a] text-[#f0b35a]" : tier === "B" ? "border-white/50 text-white/75" : "border-white/25 text-white/55"}`}>
            Tier {tier}
          </span>
          <span className="border border-white/25 px-1.5 py-0.5 text-white/60">{sourceType}</span>
        </span>
      </span>
    </button>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  }).format(new Date(`${value}T12:00:00-07:00`));
}

function formatUpdatedAt(value: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  }).format(d);
}

