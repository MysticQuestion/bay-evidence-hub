import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { PageHeader } from "@/components/editorial";
import {
  ComparabilityMatrix,
  LimitsCard,
  ProvenanceStrip,
  type MatrixCounty,
} from "@/components/evidence-record";
import {
  HUD_PIT_WORKBOOK_URL,
  PIT_COC_NAMES,
  PIT_COUNTIES,
  PIT_COUNTS,
  PIT_YEARS,
} from "@/lib/data/pit-counts";

const NUMBER_FORMAT = new Intl.NumberFormat("en-US");

export const Route = createFileRoute("/data_/comparisons")({
  head: () => ({
    meta: [
      { title: "PIT Comparability Check · Bay Evidence" },
      {
        name: "description",
        content:
          "Check whether two Bay Area PIT observations share a standardized source, reporting geography, and full-count coverage before describing change.",
      },
    ],
  }),
  component: ComparisonsPage,
});

function ComparisonsPage() {
  const [county, setCounty] = useState(PIT_COUNTIES[0]);
  const [fromYear, setFromYear] = useState(PIT_YEARS[0]);
  const [toYear, setToYear] = useState(PIT_YEARS[PIT_YEARS.length - 1]);

  const matrix = useMemo<MatrixCounty[]>(
    () =>
      PIT_COUNTIES.map((name) => {
        const rows = PIT_COUNTS.filter((row) => row.county === name);
        return {
          county: name,
          verified: rows.length === PIT_YEARS.length,
          cells: Object.fromEntries(
            rows.map((row) => [
              row.year,
              row.countType === "Sheltered-Only Count" ? "partial" : "comparable",
            ]),
          ),
        } as MatrixCounty;
      }),
    [],
  );

  const first = PIT_COUNTS.find((row) => row.county === county && row.year === fromYear);
  const second = PIT_COUNTS.find((row) => row.county === county && row.year === toYear);
  const sameYear = fromYear === toYear;
  const partial =
    first?.countType === "Sheltered-Only Count" || second?.countType === "Sheltered-Only Count";
  const hasBoth = Boolean(first && second);
  const change = first && second ? ((second.total - first.total) / first.total) * 100 : null;
  const caution = sameYear || partial || !hasBoth;

  const verdict = sameYear
    ? "Choose two different years"
    : !hasBoth
      ? "Not comparable"
      : partial
        ? "Not comparable as two full counts"
        : "Comparable with a stated caveat";

  const explanation = sameYear
    ? "A change claim requires two different observations."
    : !hasBoth
      ? "The retained federal series does not contain both selected observations."
      : partial
        ? `HUD marks ${county} in one selected year as sheltered-only coverage. Its unsheltered field must not be described as a newly enumerated full count.`
        : `Both observations come from the same HUD CoC series and reporting geography. The stored source establishes coverage consistency, but it does not establish that every local field-enumeration practice was unchanged.`;

  return (
    <>
      <PageHeader
        eyebrow="Comparability check"
        title="Before you call a difference a trend, check the record."
        lede="Select one Bay Area Continuum of Care and two years. The result names the source series, count coverage, reporting geography, limitation, and direct records behind the comparison."
      >
        <ProvenanceStrip
          recordId="PIT-RECONCILIATION-2026-07-14"
          tier="A"
          tierLabel="Primary"
          sourceType="Federal administrative dataset"
          publisher="U.S. Department of Housing and Urban Development"
          publishedDate="2024"
          retrievedDate="2026-07-14"
          qualityState="CURRENT"
        />
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-12 px-6 py-10">
        <section aria-labelledby="check-title">
          <div className="stone-section-kicker">Deadline utility</div>
          <h2 id="check-title" className="mt-3 font-serif text-3xl md:text-4xl">
            Check two PIT observations
          </h2>
          <div className="comparison-tool mt-6">
            <Select
              label="Continuum of Care"
              value={county}
              onChange={(value) => setCounty(value as typeof county)}
              options={PIT_COUNTIES}
            />
            <Select
              label="From year"
              value={String(fromYear)}
              onChange={(value) => setFromYear(Number(value))}
              options={PIT_YEARS.map(String)}
            />
            <Select
              label="To year"
              value={String(toYear)}
              onChange={(value) => setToYear(Number(value))}
              options={PIT_YEARS.map(String)}
            />
          </div>

          <div className={`comparison-verdict ${caution ? "caution" : ""}`} aria-live="polite">
            <div className="stone-category-label">{caution ? "Caution" : "Result"}</div>
            <strong>{verdict}</strong>
            <p>{explanation}</p>
            {first && second && !sameYear ? (
              <dl className="mt-5 grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
                <div>
                  <dt className="stone-category-label">{fromYear}</dt>
                  <dd className="mt-1 font-mono text-xl">{NUMBER_FORMAT.format(first.total)}</dd>
                </div>
                <div>
                  <dt className="stone-category-label">{toYear}</dt>
                  <dd className="mt-1 font-mono text-xl">{NUMBER_FORMAT.format(second.total)}</dd>
                </div>
                <div>
                  <dt className="stone-category-label">Arithmetic difference</dt>
                  <dd className="mt-1 font-mono text-xl">
                    {change === null ? "—" : `${change >= 0 ? "+" : ""}${change.toFixed(1)}%`}
                  </dd>
                </div>
              </dl>
            ) : null}
            {first && second ? (
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <a href={first.sourceUrl} target="_blank" rel="noopener noreferrer">
                  Open {fromYear} HUD record ↗
                </a>
                <a href={second.sourceUrl} target="_blank" rel="noopener noreferrer">
                  Open {toYear} HUD record ↗
                </a>
                <span className="font-mono text-xs text-muted-foreground">
                  {PIT_COC_NAMES[first.cocCode]}
                </span>
              </div>
            ) : null}
          </div>

          <LimitsCard>
            <p>
              This check establishes whether the selected values share the retained HUD series, CoC
              geography, and full-count coverage label. It does not prove that local enumeration,
              outreach, weather, participation, or field practice was identical between years.
            </p>
          </LimitsCard>
        </section>

        <ComparabilityMatrix years={PIT_YEARS} counties={matrix} />

        <section className="grid gap-8 border-t border-border pt-8 md:grid-cols-2">
          <div>
            <div className="stone-category-label">Source of record</div>
            <h2 className="mt-2 font-serif text-2xl">One federal series, retained row by row</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              All 36 observations come from HUD’s 2007–2024 CoC workbook. County names are
              reader-facing labels; the result always names the underlying federal CoC.
            </p>
            <a className="mt-4 inline-block text-sm" href={HUD_PIT_WORKBOOK_URL}>
              Open the HUD workbook ↗
            </a>
          </div>
          <div>
            <div className="stone-category-label">Full table</div>
            <h2 className="mt-2 font-serif text-2xl">Inspect the values and coverage fields</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The counts page exposes emergency shelter, transitional housing, Safe Haven,
              sheltered, unsheltered, total, count type, and the direct source for every row.
            </p>
            <Link className="mt-4 inline-block text-sm" to="/counts">
              Open standardized observations →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
