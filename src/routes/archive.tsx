import { createFileRoute } from "@tanstack/react-router";
import { ZoneLanding } from "@/components/zone-landing";
import { getBayEvidenceZone } from "@/lib/site-zones";

export const Route = createFileRoute("/archive")({
  head: () => ({
    meta: [
      { title: "Archive · Bay Evidence" },
      {
        name: "description",
        content:
          "The durable Bay Evidence record: reporting, primary documents, data, chronology, research provenance, institutional history, and evidence relationships.",
      },
    ],
    links: [{ rel: "canonical", href: "/archive" }],
  }),
  component: ArchivePage,
});

function ArchivePage() {
  return <ZoneLanding zone={getBayEvidenceZone("archive")} />;
}
