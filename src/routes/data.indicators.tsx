import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { INDICATOR_REGISTRY } from "@/lib/indicator-registry";

export const Route = createFileRoute("/data/indicators")({
  head: () => ({ meta: [{ title: "Indicator Registry · Bay Evidence" }] }),
  component: IndicatorsPage,
});

function IndicatorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Indicator Registry"
        title="Define the measure before drawing the chart"
        lede="Every quantitative indicator should carry a public definition, unit, geography, frequency, source system, known limitation, comparability warning, and integration state."
      />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {INDICATOR_REGISTRY.map((indicator, index) => (
            <article
              key={indicator.slug}
              className="grid gap-5 py-7 lg:grid-cols-[4rem_18rem_1fr_14rem]"
            >
              <div className="font-mono text-xs text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div>
                <h2 className="font-serif text-xl leading-snug">{indicator.name}</h2>
                <div className="mt-2 font-mono text-[10px] text-brick">{indicator.state}</div>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-foreground/85">
                <p>{indicator.definition}</p>
                <p className="text-muted-foreground">
                  <strong className="font-medium text-foreground">Limitation:</strong>{" "}
                  {indicator.knownLimitations}
                </p>
                <p className="text-muted-foreground">
                  <strong className="font-medium text-foreground">Comparability:</strong>{" "}
                  {indicator.comparabilityWarning}
                </p>
              </div>
              <dl className="space-y-3 text-xs">
                <Field label="Unit" value={indicator.unit} />
                <Field label="Geography" value={indicator.geography} />
                <Field label="Frequency" value={indicator.frequency} />
                <Field label="Primary source" value={indicator.primarySource} />
              </dl>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="small-caps text-[10px] text-muted-foreground">{label}</dt>
      <dd className="mt-1 leading-relaxed text-foreground/80">{value}</dd>
    </div>
  );
}
