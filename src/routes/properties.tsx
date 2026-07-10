import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";
import { PROPERTIES } from "@/lib/data/entities";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "Properties & facilities — Bay Evidence dossier registry" },
      { name: "description", content: "Parcel- and facility-level dossiers for PSH, interim housing, shelters, navigation centers, safe parking, and tiny home villages. Schema live; parcel-level records under review before publication." },
      { property: "og:title", content: "Properties · Bay Evidence" },
      { property: "og:description", content: "Facility-level dossiers. Schema live; parcel-level records under review before publication." },
    ],
  }),
  component: PropertiesIndex,
});

function PropertiesIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Facilities registry"
        title="Properties & facilities"
        lede="Facility-level dossiers for PSH, interim housing, shelters, navigation centers, safe parking, and tiny home villages. Fields include parcel, owner, operator, acquisition price, subsidies, affordability covenant, code complaints, and disposition risk."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Coverage developing">
          Parcel-level dossiers require verified source data before
          publication. Bay Evidence will not publish assessed values,
          acquisition prices, or complaint counts without a primary
          source. The schema is live so records can be added without
          any further data-model change.
        </MethodCallout>

        {PROPERTIES.length === 0 ? (
          <div className="rule-top rule-bottom py-10 text-center text-sm text-muted-foreground">
            No property dossiers published yet. See the Homekey Tracker on the
            Money page for the property-level acquisition record that already
            exists in structured form.
          </div>
        ) : (
          <ul className="divide-y divide-border rule-top rule-bottom">
            {PROPERTIES.map((p) => (
              <li key={p.slug} className="py-4">{p.name}</li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
