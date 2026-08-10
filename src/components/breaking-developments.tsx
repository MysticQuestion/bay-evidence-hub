import { useMemo, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BREAKING_DEVELOPMENTS, type BreakingDevelopment } from "@/lib/breaking-developments";

const STATUS_LABELS = {
  NEW: "Breaking",
  WATCH: "Watch",
  IMPLEMENTATION: "Implementation",
} as const;

type SortOrder = "newest" | "oldest";
type EvidenceTier = "A" | "B" | "C" | "D" | "E";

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

function deriveTier(item: BreakingDevelopment): EvidenceTier {
  const s = item.sourceClass.toLowerCase();
  if (/documentary|first-person|oral history|testimony/.test(s)) return "E";
  if (/journalism|investigative|broadcast|business|real-estate|education|news/.test(s)) return "D";
  if (/peer-reviewed|journal article|systematic review|randomized|longitudinal study/.test(s)) return "B";
  if (/official|primary state|state law|federal court|court order|enacted|legislative|public-law|state policy|agency announcement|administrative restructuring/.test(s)) return "A";
  return "C";
}

function deriveSourceType(item: BreakingDevelopment): string {
  const s = item.sourceClass.toLowerCase();
  if (/court order|federal court/.test(s)) return "Court order";
  if (/state law|enacted|public-law|legislat/.test(s)) return "Legislation";
  if (/budget|appropriation/.test(s)) return "Budget";
  if (/audit/.test(s)) return "Audit";
  if (/legal|litigation|complaint/.test(s)) return "Legal";
  if (/investigative/.test(s)) return "Investigative journalism";
  if (/broadcast/.test(s)) return "Broadcast journalism";
  if (/journalism|news/.test(s)) return "Journalism";
  if (/research|study|university/.test(s)) return "Research";
  if (/report/.test(s)) return "Report";
  return "Source";
}

function matchesCounty(item: BreakingDevelopment, county: string) {
  if (county === "all") return true;
  return item.geography.toLowerCase().includes(county.toLowerCase());
}

export function BreakingDevelopments() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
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

  if (pathname !== "/" && pathname !== "/news") {
    return <EvidenceDeskStatusBar count={allItems.length} latestUpdatedAt={latestUpdatedAt} />;
  }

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
          <article className="border-white/20 py-5 pr-0 lg:border-r lg:pr-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
              <span className="border border-white/35 px-2 py-1 text-[#f0b35a]">{STATUS_LABELS[active.status]}</span>
              <span>{active.geography}</span>
              <span>·</span>
              <span>{active.id}</span>
            </div>

            <h2 id="breaking-developments-title" className="mt-4 max-w-4xl font-serif text-3xl leading-[1.05] md:text-4xl">
              {active.title}
            </h2>
            <p className="mt-3 max-w-4xl font-serif text-base leading-relaxed text-white/78">{active.summary}</p>

            <div className="mt-5 grid gap-4 border-t border-white/25 pt-4 md:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#f0b35a]">Why it matters</div>
                <p className="mt-2 text-sm leading-relaxed text-white/72">{active.whyItMatters}</p>
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#f0b35a]">What to watch</div>
                <p className="mt-2 text-sm leading-relaxed text-white/72">{active.watch}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
              <span>Tier {deriveTier(active)}</span>
              <span>·</span>
              <span>{deriveSourceType(active)}</span>
              <span>·</span>
              <span>Published {formatDate(active.publishedAt)}</span>
              {active.sourceUrl ? (
                <a href={active.sourceUrl} target="_blank" rel="noopener noreferrer" className="border-b border-white/40 text-white/80 hover:border-white hover:text-white">
                  Open source ↗
                </a>
              ) : null}
            </div>
          </article>

          <aside className="py-5 lg:pl-8" aria-label="Top developments">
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

            <div className="mt-3 h-[23.75rem] overflow-y-auto overscroll-contain divide-y divide-white/20 border-y border-white/20 pr-2 [scrollbar-gutter:stable]">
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

function EvidenceDeskStatusBar({ count, latestUpdatedAt }: { count: number; latestUpdatedAt: string }) {
  return (
    <div className="border-y border-[var(--stone-ink)] bg-[var(--stone-ink)] text-[var(--stone-paper-light)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-6 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em]">
        <span className="h-2 w-2 rounded-full bg-[#d84d3f]" aria-hidden="true" />
        <span className="font-bold">Evidence Desk</span>
        <span className="text-white/55">{count} tracked developments · updated {formatUpdatedAt(latestUpdatedAt)}</span>
        <Link to="/news" className="ml-auto text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white">
          Open Desk →
        </Link>
      </div>
    </div>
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
      className={`group relative grid h-[4.75rem] w-full grid-cols-[2rem_1fr] gap-3 overflow-hidden py-2.5 text-left transition ${active ? "text-white" : "text-white/62 hover:text-white"}`}
    >
      <span className={`font-mono text-xs ${active ? "text-[#f0b35a]" : "text-white/35"}`}>{String(item.rank).padStart(2, "0")}</span>
      <span className="flex min-w-0 flex-col justify-center">
        <span className="line-clamp-2 font-serif text-sm leading-snug">{item.title}</span>
        <span className="mt-1 hidden truncate text-[11px] leading-snug text-white/55 group-hover:block group-focus-visible:block">
          {item.summary}
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] group-hover:hidden group-focus-visible:hidden">
          <span className={`border px-1.5 py-0.5 ${tier === "A" ? "border-[#f0b35a] text-[#f0b35a]" : tier === "B" ? "border-white/65 text-white/85" : tier === "C" ? "border-white/45 text-white/70" : tier === "D" ? "border-white/30 text-white/60" : "border-white/20 text-white/50"}`}>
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
