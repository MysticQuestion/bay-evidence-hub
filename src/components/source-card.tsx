import type {
  EvidenceTier,
  InstitutionalPosition,
  LinkStatus,
  Source,
} from "@/lib/sources";
import { POSITION_LABEL, TIER_DESCRIPTION, TOPIC_LABEL } from "@/lib/sources";

const TIER_STYLE: Record<EvidenceTier, string> = {
  A: "bg-brick text-primary-foreground",
  B: "bg-slate-blue text-primary-foreground",
  C: "bg-brick-soft text-ink",
  D: "bg-slate-blue-soft text-ink",
  E: "bg-muted text-muted-foreground",
};

export function TierBadge({ tier }: { tier: EvidenceTier }) {
  return (
    <span
      title={`Tier ${tier}: ${TIER_DESCRIPTION[tier]}`}
      className={`inline-flex items-center rounded-sm px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${TIER_STYLE[tier]}`}
    >
      TIER {tier}
    </span>
  );
}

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

export function PositionLabel({ position }: { position: InstitutionalPosition }) {
  return (
    <span className="small-caps text-[10px] text-slate-blue">
      {POSITION_LABEL[position]}
    </span>
  );
}

export function SourceCard({ source }: { source: Source }) {
  return (
    <article className="catalog-card group hover:catalog-card-hover flex flex-col">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
        <span className="font-mono">{source.year}</span>
        <span aria-hidden>·</span>
        <PositionLabel position={source.position} />
        <span aria-hidden>·</span>
        <span className="uppercase tracking-wider">{source.medium.replace("-", " ")}</span>
        <span className="ml-auto flex items-center gap-2">
          <TierBadge tier={source.tier} />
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

      {(source.whyItMatters || source.bestUsedFor) && (
        <dl className="mt-3 space-y-1.5 text-xs">
          {source.whyItMatters && (
            <div>
              <dt className="small-caps inline text-brick">Why this matters ·</dt>{" "}
              <dd className="inline text-foreground/80">{source.whyItMatters}</dd>
            </div>
          )}
          {source.bestUsedFor && (
            <div>
              <dt className="small-caps inline text-brick">Best used for ·</dt>{" "}
              <dd className="inline text-foreground/80">{source.bestUsedFor}</dd>
            </div>
          )}
        </dl>
      )}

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
