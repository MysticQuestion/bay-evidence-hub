import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";

export const Route = createFileRoute("/data/downloads")({
  head: () => ({
    meta: [
      { title: "Downloads — Bay Evidence CSV / JSON exports" },
      { name: "description", content: "Machine-readable exports of the Bay Evidence corpus and structured registries. Coverage developing." },
      { property: "og:title", content: "Downloads · Bay Evidence" },
      { property: "og:description", content: "Machine-readable exports. Coverage developing." },
    ],
  }),
  component: DownloadsPage,
});

function DownloadsPage() {
  return (
    <>
      <PageHeader eyebrow="Data observatory" title="Downloads" lede="Machine-readable exports of the Bay Evidence corpus and structured registries." />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Coverage developing">
          Signed, versioned CSV and JSON bundles with data dictionaries are in
          preparation. In the interim, all records can be inspected on the{" "}
          <Link to="/library" className="text-brick hover:underline">library</Link>{" "}
          and structured explorer.
        </MethodCallout>
      </div>
    </>
  );
}
