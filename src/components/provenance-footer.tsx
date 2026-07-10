// Detail-view provenance surface. Renders the public-trust fields from
// DATA_GOVERNANCE.md §1 for a single Source. Fields absent from the record
// display as "—" (never fabricated).

import type { Source } from "@/lib/sources";
import { POSITION_LABEL } from "@/lib/sources";
import {
  FRESHNESS_LABEL,
  QUALITY_LABEL,
  computeFreshness,
} from "@/lib/evidence/freshness";
import { registryEntry, resolveGovernance } from "@/lib/evidence/registry";
import { EvidenceBadge } from "./evidence-badge";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[10rem_1fr] gap-3 border-b border-border/60 py-2 text-xs">
      <dt className="small-caps text-muted-foreground">{label}</dt>
      <dd className="font-mono text-foreground/90">{children}</dd>
    </div>
  );
}

const DASH = <span className="text-muted-foreground">—</span>;

export function ProvenanceFooter({ source }: { source: Source }) {
  const gov = resolveGovernance(source);
  const freshness =
    gov.freshnessOverride ??
    computeFreshness({
      publishedAt: gov.publishedAt,
      expectedCadence: gov.expectedCadence,
      supersededBy: gov.supersededBy,
      isHistorical: gov.isHistorical,
    });
  const quality = gov.quality ?? "PENDING_REVIEW";
  const registry = source.registryId ? registryEntry(source.registryId) : undefined;

  return (
    <section
      className="rule-top mt-6 pt-4"
      aria-label={`Provenance for ${source.title}`}
    >
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span className="small-caps text-xs text-brick">Provenance</span>
        <EvidenceBadge source={source} size="md" />
      </div>
      <dl className="text-sm">
        <Row label="Record ID">{source.id}</Row>
        <Row label="Publisher">
          {source.publisher}
          {source.institution && source.institution !== source.publisher ? (
            <span className="text-muted-foreground"> · {source.institution}</span>
          ) : null}
        </Row>
        <Row label="Source class">{POSITION_LABEL[source.position]}</Row>
        <Row label="Canonical URL">
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brick underline decoration-brick/40 underline-offset-2 hover:decoration-brick"
          >
            {source.url}
          </a>
        </Row>
        <Row label="Reference period">
          {source.referencePeriod
            ? `${source.referencePeriod.start} → ${source.referencePeriod.end}`
            : DASH}
        </Row>
        <Row label="Published">{gov.publishedAt ?? DASH}</Row>
        <Row label="Retrieved">{source.retrievedAt ?? DASH}</Row>
        <Row label="Expected cadence">{gov.expectedCadence ?? registry?.expectedCadence ?? DASH}</Row>
        <Row label="Last reviewed">{source.lastReviewedAt ?? DASH}</Row>
        <Row label="Freshness">{FRESHNESS_LABEL[freshness]}</Row>
        <Row label="Evidence quality">{QUALITY_LABEL[quality]}</Row>
        <Row label="Methodology">
          {source.methodologyNote ?? DASH}
        </Row>
        <Row label="Limitations">{source.limitations ?? DASH}</Row>
        <Row label="Supersedes">
          {source.supersedes?.length ? source.supersedes.join(", ") : DASH}
        </Row>
        <Row label="Superseded by">{source.supersededBy ?? DASH}</Row>
      </dl>
    </section>
  );
}
