import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";

export const Route = createFileRoute("/data/maps")({
  head: () => ({
    meta: [
      { title: "Maps — Bay Evidence geographic views" },
      { name: "description", content: "Geographic views over Bay Area housing and homelessness data. Coverage developing." },
      { property: "og:title", content: "Maps · Bay Evidence" },
      { property: "og:description", content: "Geographic views. Coverage developing." },
    ],
  }),
  component: MapsPage,
});

function MapsPage() {
  return (
    <>
      <PageHeader eyebrow="Data observatory" title="Maps" lede="Geographic views over Bay Area data." />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Coverage developing">
          Choropleth and dot-density maps require verified geocoded records.
          In the interim, see the{" "}
          <Link to="/counties" className="text-brick hover:underline">nine county rooms</Link>{" "}
          and the{" "}
          <Link to="/oak-311" className="text-brick hover:underline">OAK 311 live view</Link>.
        </MethodCallout>
      </div>
    </>
  );
}
