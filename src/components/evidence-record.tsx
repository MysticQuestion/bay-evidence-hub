import type { ReactNode } from "react";

export type QualityState =
  "CURRENT" | "PROVISIONAL" | "METHOD BREAK" | "PENDING REVIEW" | "SUPERSEDED";

type ProvenanceStripProps = {
  recordId: string;
  tier: "A" | "B" | "C" | "D" | "E";
  tierLabel?: string;
  sourceType?: string;
  publisher: string;
  publishedDate: string;
  retrievedDate: string;
  qualityState?: QualityState;
};

export function ProvenanceStrip({
  recordId,
  tier,
  tierLabel,
  sourceType,
  publisher,
  publishedDate,
  retrievedDate,
  qualityState = "CURRENT",
}: ProvenanceStripProps) {
  const required = { recordId, tier, publisher, publishedDate, retrievedDate };
  const missing = Object.entries(required)
    .filter(([, value]) => !String(value).trim())
    .map(([key]) => key);

  if (missing.length > 0) {
    throw new Error(`Incomplete provenance: missing ${missing.join(", ")}`);
  }

  const caution = qualityState !== "CURRENT";

  return (
    <div className="provenance-strip" aria-label="Source provenance">
      <span className="provenance-pill provenance-id">{recordId}</span>
      <span className="provenance-pill provenance-tier">
        Tier {tier}
        {tierLabel ? ` · ${tierLabel}` : ""}
      </span>
      {sourceType ? <span className="provenance-pill">{sourceType}</span> : null}
      <span className="provenance-pill">{publisher}</span>
      <span className="provenance-pill">Published {publishedDate}</span>
      <span className="provenance-pill">Retrieved {retrievedDate}</span>
      <span className={`provenance-pill ${caution ? "provenance-caution" : ""}`}>
        {caution ? "▲ " : ""}
        {qualityState}
      </span>
    </div>
  );
}

export function LimitsCard({
  heading = "What this record cannot tell you",
  children,
}: {
  heading?: string;
  children: ReactNode;
}) {
  return (
    <aside className="limits-card">
      <h2>{heading}</h2>
      <div>{children}</div>
    </aside>
  );
}

export type MatrixState = "comparable" | "partial" | "methodBreak" | "unverified";

export type MatrixCounty = {
  county: string;
  verified: boolean;
  cells: Record<number, MatrixState>;
};

export function ComparabilityMatrix({
  years,
  counties,
}: {
  years: readonly number[];
  counties: readonly MatrixCounty[];
}) {
  const verifiedCount = counties.filter((county) => county.verified).length;
  const width = 840;
  const labelWidth = 138;
  const top = 44;
  const rowHeight = 31;
  const cellWidth = (width - labelWidth - 24) / Math.max(years.length, 1);
  const height = top + counties.length * rowHeight + 12;

  return (
    <figure className="evidence-figure">
      <header className="evidence-figure-head">
        <div>
          <h2>Which observations can be compared</h2>
          <p>PIT count coverage · nine Bay Area Continuums of Care</p>
        </div>
        <span>
          {verifiedCount} of {counties.length} rows verified
        </span>
      </header>
      <div className="evidence-figure-body">
        <svg
          className="comparison-matrix"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Point-in-Time count coverage matrix. ${verifiedCount} of ${counties.length} rows verified.`}
        >
          {years.map((year, index) => (
            <text
              key={year}
              className="matrix-year"
              x={labelWidth + index * cellWidth + cellWidth / 2}
              y={20}
              textAnchor="middle"
            >
              {year}
            </text>
          ))}
          {counties.map((county, rowIndex) => {
            const y = top + rowIndex * rowHeight;
            return (
              <g key={county.county}>
                <text
                  className={
                    county.verified ? "matrix-county" : "matrix-county matrix-unverified-label"
                  }
                  x={labelWidth - 12}
                  y={y + 4}
                  textAnchor="end"
                >
                  {county.county}
                </text>
                <line className="matrix-guide" x1={labelWidth} x2={width - 12} y1={y} y2={y} />
                {years.map((year, columnIndex) => {
                  const state = county.cells[year] ?? "unverified";
                  const x = labelWidth + columnIndex * cellWidth + cellWidth / 2;
                  const label =
                    state === "methodBreak"
                      ? "method break; comparison unsafe"
                      : state === "partial"
                        ? "no full count or partial coverage"
                        : state === "comparable"
                          ? "published full-count observation"
                          : "not yet verified; no claim made";
                  return (
                    <g key={year} className="matrix-cell">
                      <title>
                        {county.county} · {year} · {label}
                      </title>
                      {state === "comparable" ? (
                        <circle className="matrix-comparable" cx={x} cy={y} r={4} />
                      ) : null}
                      {state === "partial" ? (
                        <circle className="matrix-partial" cx={x} cy={y} r={5} />
                      ) : null}
                      {state === "methodBreak" ? (
                        <rect
                          className="matrix-break"
                          x={x - 9}
                          y={y - 3}
                          width={18}
                          height={6}
                          rx={3}
                        />
                      ) : null}
                      {state === "unverified" ? (
                        <line className="matrix-unverified" x1={x - 7} x2={x + 7} y1={y} y2={y} />
                      ) : null}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
        <div className="matrix-legend" aria-label="Matrix legend">
          <span>
            <i className="legend-comparable" />
            Published full count
          </span>
          <span>
            <i className="legend-partial" />
            Partial coverage
          </span>
          <span>
            <i className="legend-break" />
            Method break
          </span>
          <span>
            <i className="legend-unverified" />
            Not verified
          </span>
        </div>
      </div>
      <figcaption className="evidence-figure-foot">
        A published observation is not automatically proof of trend comparability. The utility below
        checks source series, reporting geography, coverage, and the selected years before returning
        a verdict.
      </figcaption>
    </figure>
  );
}
