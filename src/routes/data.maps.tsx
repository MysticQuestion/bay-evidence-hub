import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/data/maps")({
  head: () => ({ meta: [{ title: "Maps · Bay Evidence" }] }),
  component: MapsPage,
});

const LEVELS = [
  "Region",
  "County",
  "Continuum of Care",
  "City",
  "Council district",
  "Supervisorial district",
  "Census tract",
  "Neighborhood",
  "Corridor",
  "Facility",
];
const OVERLAYS = [
  "PIT and service geography",
  "Rent burden",
  "Poverty",
  "Race and ethnicity",
  "Age",
  "Disability",
  "Transit",
  "Hospitals and care systems",
  "Jails and institutional discharge points",
  "Shelters",
  "Affordable housing",
  "Permanent supportive housing",
  "Voucher concentration",
  "Eviction filings",
  "Environmental burden",
  "Extreme heat",
  "Flood risk",
  "Wildfire smoke",
  "Public bathrooms",
  "Libraries",
  "Material survival infrastructure",
];

function MapsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Geographic explorer"
        title="Geography is a first-class evidence interface"
        lede="Bay Evidence must distinguish where people sleep, where they lost housing, where they receive services, and where they were last stably housed. Those are not synonymous geographies."
      />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-12">
        <section>
          <h2 className="font-serif text-3xl">Navigation levels</h2>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {LEVELS.map((level, index) => (
              <span key={level} className="contents">
                <span className="border border-border px-3 py-2 text-sm">{level}</span>
                {index < LEVELS.length - 1 && <span className="text-muted-foreground">→</span>}
              </span>
            ))}
          </div>
        </section>
        <section>
          <h2 className="font-serif text-3xl">Analytical overlays</h2>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {OVERLAYS.map((overlay) => (
              <div key={overlay} className="bg-background p-4 text-sm text-foreground/80">
                {overlay}
              </div>
            ))}
          </div>
        </section>
        <section className="border-l-4 border-brick pl-5">
          <div className="small-caps text-xs text-brick">Current state</div>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">
            GEOGRAPHIC ARCHITECTURE DEFINED · MULTI-LAYER MAP INTEGRATION DEVELOPING. Use the nine{" "}
            <Link to="/counties" className="font-semibold text-brick hover:underline">
              county data rooms
            </Link>{" "}
            for the current geographic evidence interface.
          </p>
        </section>
      </main>
    </>
  );
}
