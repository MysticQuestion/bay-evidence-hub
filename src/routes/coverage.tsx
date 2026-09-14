import { createFileRoute } from "@tanstack/react-router";
import { ZoneLanding } from "@/components/zone-landing";
import { getBayEvidenceZone } from "@/lib/site-zones";

export const Route = createFileRoute("/coverage")({
  head: () => ({
    meta: [
      { title: "Coverage · Bay Evidence" },
      {
        name: "description",
        content:
          "Living Bay Area subject hubs for housing and homelessness, public money, police accountability, nonprofits, health, courts, data, and regional institutions.",
      },
    ],
    links: [{ rel: "canonical", href: "/coverage" }],
  }),
  component: CoveragePage,
});

function CoveragePage() {
  return <ZoneLanding zone={getBayEvidenceZone("coverage")} />;
}
