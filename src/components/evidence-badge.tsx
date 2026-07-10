// Muted, non-color-only status pills. Used everywhere: SourceCard, featured
// investigations, homepage stat tiles. Each pill carries a glyph + text label
// so the status is legible without color perception.

import type { EvidenceTier, Source } from "@/lib/sources";
import { TIER_DESCRIPTION } from "@/lib/sources";
import {
  FRESHNESS_DESCRIPTION,
  FRESHNESS_GLYPH,
  FRESHNESS_LABEL,
  QUALITY_DESCRIPTION,
  QUALITY_GLYPH,
  QUALITY_LABEL,
  computeFreshness,
  type FreshnessState,
  type QualityState,
} from "@/lib/evidence/freshness";
import { resolveGovernance } from "@/lib/evidence/registry";

type Size = "sm" | "md";

function base(size: Size) {
  return [
    "inline-flex items-center gap-1 rounded-sm border font-mono",
    size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]",
    "border-border/70 bg-muted/40 text-muted-foreground",
  ].join(" ");
}

export function TierPill({
  tier,
  size = "sm",
}: {
  tier: EvidenceTier;
  size?: Size;
}) {
  return (
    <span
      className={`${base(size)} text-tier-${tier.toLowerCase()}`}
      title={`Tier ${tier} — ${TIER_DESCRIPTION[tier]}`}
    >
      <span aria-hidden="true">◆</span>
      <span className="tracking-wider">Tier&nbsp;{tier}</span>
    </span>
  );
}

export function FreshnessPill({
  state,
  size = "sm",
}: {
  state: FreshnessState;
  size?: Size;
}) {
  const cls = `freshness-${state.toLowerCase().replace(/_/g, "-")}`;
  return (
    <span
      className={`${base(size)} ${cls}`}
      title={`Freshness: ${FRESHNESS_LABEL[state]} — ${FRESHNESS_DESCRIPTION[state]}`}
    >
      <span aria-hidden="true">{FRESHNESS_GLYPH[state]}</span>
      <span>{FRESHNESS_LABEL[state]}</span>
    </span>
  );
}

export function QualityPill({
  state,
  size = "sm",
}: {
  state: QualityState;
  size?: Size;
}) {
  const cls = `quality-${state.toLowerCase().replace(/_/g, "-")}`;
  return (
    <span
      className={`${base(size)} ${cls}`}
      title={`Evidence quality: ${QUALITY_LABEL[state]} — ${QUALITY_DESCRIPTION[state]}`}
    >
      <span aria-hidden="true">{QUALITY_GLYPH[state]}</span>
      <span>{QUALITY_LABEL[state]}</span>
    </span>
  );
}

/** Composite badge strip: tier · freshness · quality. */
export function EvidenceBadge({
  source,
  size = "sm",
  showTier = true,
}: {
  source: Source;
  size?: Size;
  showTier?: boolean;
}) {
  const gov = resolveGovernance(source);
  const freshness =
    gov.freshnessOverride ??
    computeFreshness({
      publishedAt: gov.publishedAt,
      expectedCadence: gov.expectedCadence,
      supersededBy: gov.supersededBy,
      isHistorical: gov.isHistorical,
    });
  const quality: QualityState = gov.quality ?? "PENDING_REVIEW";

  return (
    <span
      className="inline-flex flex-wrap items-center gap-1.5"
      aria-label={`Evidence: Tier ${source.tier}, ${FRESHNESS_LABEL[freshness]}, ${QUALITY_LABEL[quality]}`}
    >
      {showTier && <TierPill tier={source.tier} size={size} />}
      <FreshnessPill state={freshness} size={size} />
      <QualityPill state={quality} size={size} />
    </span>
  );
}

/** Standalone badge for cases without a Source (e.g. stat tiles). */
export function EvidenceBadgeExplicit({
  tier,
  freshness,
  quality,
  size = "sm",
}: {
  tier?: EvidenceTier;
  freshness: FreshnessState;
  quality: QualityState;
  size?: Size;
}) {
  return (
    <span
      className="inline-flex flex-wrap items-center gap-1.5"
      aria-label={`Evidence: ${tier ? `Tier ${tier}, ` : ""}${FRESHNESS_LABEL[freshness]}, ${QUALITY_LABEL[quality]}`}
    >
      {tier && <TierPill tier={tier} size={size} />}
      <FreshnessPill state={freshness} size={size} />
      <QualityPill state={quality} size={size} />
    </span>
  );
}
