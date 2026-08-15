import { createFileRoute } from "@tanstack/react-router";
import { ZoneLanding } from "@/components/zone-landing";
import { getBayEvidenceZone } from "@/lib/site-zones";

export const Route = createFileRoute("/investigations")({
  head: () => ({
    meta: [
      { title: "Investigations · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence accountability case files connecting claims, records, public money, entities, chronology, contradictions, responses, corrections, and impact.",
      },
    ],
    links: [{ rel: "canonical", href: "/investigations" }],
  }),
  component: InvestigationsPage,
});

function InvestigationsPage() {
  return <ZoneLanding zone={getBayEvidenceZone("investigations")} />;
}
