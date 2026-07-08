import type { LinkStatus, Source } from "@/lib/sources";
import { TOPIC_LABEL } from "@/lib/sources";

const LINK_STYLE: Record<LinkStatus, string> = {
  verified: "border-green-800/30 text-green-900 bg-green-50",
  unverified: "border-yellow-800/30 text-yellow-900 bg-yellow-50",
  archived: "border-slate-500/30 text-slate-700 bg-slate-100",
};

export function LinkStatusChip({ status }: { status: LinkStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${LINK_STYLE[status]}`}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function SourceCard({ source }: { source: Source }) {
  return (
    <article className="catalog-card group hover:catalog-card-hover flex flex-col">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
        <span className="font-mono">{source.year}</span>
        <span aria-hidden>·</span>
        <span className="uppercase tracking-wider">{source.medium.replace("-", " ")}</span>
        <span className="ml-auto">
          <LinkStatusChip status={source.linkStatus} />
        </span>
      </header>

      <h3 className="mt-3 font-serif text-lg leading-snug text-foreground">
        {source.title}
      </h3>
      <div className="mt-1 text-sm text-muted-foreground">
        {source.publisher}
        {source.institution && source.institution !== source.publisher
          ? ` · ${source.institution}`
          : ""}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-foreground/85">
        {source.annotation}
      </p>

      <footer className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3 text-[11px]">
        <div className="flex flex-wrap gap-1">
          {source.jurisdictions.map((j) => (
            <span key={j} className="rounded bg-secondary px-1.5 py-0.5 text-secondary-foreground">
              {j}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {source.topics.map((t) => (
            <span key={t} className="rounded border border-border px-1.5 py-0.5 text-muted-foreground">
              {TOPIC_LABEL[t]}
            </span>
          ))}
        </div>
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-1 font-semibold text-brick hover:underline"
        >
          Open source ↗
        </a>
      </footer>
    </article>
  );
}
