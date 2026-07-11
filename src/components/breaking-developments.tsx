import { useMemo, useState } from "react";
import { BREAKING_DEVELOPMENTS, type BreakingDevelopment } from "@/lib/breaking-developments";

const STATUS_LABELS = {
  NEW: "Breaking",
  WATCH: "Watch",
  IMPLEMENTATION: "Implementation",
} as const;

export function BreakingDevelopments() {
  const items = useMemo(
    () => [...BREAKING_DEVELOPMENTS].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [],
  );
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const active = items.find((item) => item.id === activeId) ?? items[0];

  if (!active) return null;

  return (
    <section
      aria-labelledby="breaking-developments-title"
      className="border-y-2 border-[var(--stone-ink)] bg-[var(--stone-ink)] text-[var(--stone-paper-light)]"
    >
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
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.19em]">
            Live Evidence Desk
          </div>
          <div className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
            Updated July 10, 2026 · Pacific
          </div>
        </div>

        <div
          className="be-ticker overflow-hidden border-b border-white/25 py-3"
          aria-label="Breaking development headlines"
        >
          <div className="be-ticker-track flex items-center whitespace-nowrap">
            {[...items, ...items].map((item, index) => (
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

        <div className="grid gap-0 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,.55fr)]">
          <article className="border-white/20 py-7 pr-0 lg:border-r lg:pr-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
              <span className="border border-white/35 px-2 py-1 text-[#f0b35a]">
                {STATUS_LABELS[active.status]}
              </span>
              <span>{active.geography}</span>
              <span>·</span>
              <span>{active.id}</span>
            </div>

            <h2
              id="breaking-developments-title"
              className="mt-5 max-w-4xl font-serif text-3xl leading-[1.05] md:text-5xl"
            >
              {active.title}
            </h2>
            <p className="mt-5 max-w-4xl font-serif text-lg leading-relaxed text-white/78">
              {active.summary}
            </p>

            <div className="mt-7 grid gap-5 border-t border-white/25 pt-5 md:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#f0b35a]">
                  Why it matters
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/72">{active.whyItMatters}</p>
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#f0b35a]">
                  What to watch
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/72">{active.watch}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
              <span>{active.sourceClass}</span>
              <span>·</span>
              <span>Published {formatDate(active.publishedAt)}</span>
              {active.sourceUrl ? (
                <a
                  href={active.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-white/40 text-white/80 hover:border-white hover:text-white"
                >
                  Open source ↗
                </a>
              ) : null}
            </div>
          </article>

          <aside className="py-7 lg:pl-8" aria-label="Top five developments">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.17em] text-white/55">
              Top five developments
            </div>
            <div className="mt-3 divide-y divide-white/20 border-y border-white/20">
              {[...items]
                .sort((a, b) => a.rank - b.rank)
                .map((item) => (
                  <DevelopmentButton
                    key={item.id}
                    item={item}
                    active={item.id === active.id}
                    onSelect={setActiveId}
                  />
                ))}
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
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      aria-pressed={active}
      className={`grid w-full grid-cols-[2rem_1fr] gap-3 py-4 text-left transition ${active ? "text-white" : "text-white/62 hover:text-white"}`}
    >
      <span className={`font-mono text-xs ${active ? "text-[#f0b35a]" : "text-white/35"}`}>
        {String(item.rank).padStart(2, "0")}
      </span>
      <span className="font-serif text-base leading-snug">{item.title}</span>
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
