import { createFileRoute } from "@tanstack/react-router";
import { ZoneLanding } from "@/components/zone-landing";
import { getBayEvidenceZone } from "@/lib/site-zones";

export const Route = createFileRoute("/transparency")({
  head: () => ({
    meta: [
      { title: "Transparency · Bay Evidence" },
      {
        name: "description",
        content:
          "Citizens Transparency Institute, public records, OSINT, government accountability, personal-data access, research safety, and civic intelligence tools.",
      },
    ],
    links: [{ rel: "canonical", href: "/transparency" }],
  }),
  component: TransparencyPage,
});

function TransparencyPage() {
  return <ZoneLanding zone={getBayEvidenceZone("transparency")} />;
}
