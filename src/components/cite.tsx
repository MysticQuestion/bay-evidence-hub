import type { ReactNode } from "react";
import type { FreshnessState, QualityState } from "@/lib/evidence/freshness";
import { FRESHNESS_GLYPH, FRESHNESS_LABEL, QUALITY_GLYPH, QUALITY_LABEL } from "@/lib/evidence/freshness";

export interface SourceRef {
  n: number;
  label: string;
  url: string;
  publisher?: string;
  date?: string;
  freshness?: FreshnessState;
  quality?: QualityState;
}

/** Inline superscript citation. Numbers map to the accompanying SourcesList. */
export function Cite({ n }: { n: number | number[] }) {
  const list = Array.isArray(n) ? n : [n];
  return (
    <sup className="ml-0.5 whitespace-nowrap font-mono text-[10px] font-semibold text-brick">
      {list.map((num, i) => (
        <span key={num}>
          {i > 0 && <span className="text-muted-foreground">,</span>}
          <a
            href={`#src-${num}`}
            className="hover:underline"
            aria-label={`Source ${num}`}
          >
            [{num}]
          </a>
        </span>
      ))}
    </sup>
  );
}

export function SourcesList({
  sources,
  title = "Sources",
  children,
}: {
  sources: SourceRef[];
  title?: string;
  children?: ReactNode;
}) {
  return (
    <section className="mt-16 rule-top">
      <div className="pt-6">
        <h2 className="small-caps mb-4 text-xs text-brick">{title}</h2>
        {children && (
          <p className="mb-4 text-xs text-muted-foreground">{children}</p>
        )}
        <ol className="space-y-2 text-xs leading-relaxed text-foreground/85">
          {sources.map((s) => (
            <li key={s.n} id={`src-${s.n}`} className="flex gap-3 scroll-mt-24">
              <span className="font-mono text-brick">[{s.n}]</span>
              <span className="flex-1">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline decoration-brick/40 underline-offset-2 hover:decoration-brick"
                >
                  {s.label}
                </a>
                {s.publisher && (
                  <span className="text-muted-foreground"> · {s.publisher}</span>
                )}
                {s.date && (
                  <span className="text-muted-foreground"> · {s.date}</span>
                )}
                {s.freshness && (
                  <span
                    className={`ml-2 inline-flex items-center gap-1 font-mono text-[10px] freshness-${s.freshness.toLowerCase().replace(/_/g, "-")}`}
                    title={`Freshness: ${FRESHNESS_LABEL[s.freshness]}`}
                  >
                    <span aria-hidden="true">{FRESHNESS_GLYPH[s.freshness]}</span>
                    {FRESHNESS_LABEL[s.freshness]}
                  </span>
                )}
                {s.quality && (
                  <span
                    className={`ml-2 inline-flex items-center gap-1 font-mono text-[10px] quality-${s.quality.toLowerCase().replace(/_/g, "-")}`}
                    title={`Quality: ${QUALITY_LABEL[s.quality]}`}
                  >
                    <span aria-hidden="true">{QUALITY_GLYPH[s.quality]}</span>
                    {QUALITY_LABEL[s.quality]}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
