import { createFileRoute } from "@tanstack/react-router";
import { ZoneLanding } from "@/components/zone-landing";
import { getBayEvidenceZone } from "@/lib/site-zones";

export const Route = createFileRoute("/newsroom")({
  head: () => ({
    meta: [
      { title: "Newsroom · Bay Evidence" },
      {
        name: "description",
        content:
          "Current Bay Area accountability news, research intake, institutional developments, public records, original reporting, and material updates organized for follow-through.",
      },
    ],
    links: [{ rel: "canonical", href: "/newsroom" }],
  }),
  component: NewsroomPage,
});

function NewsroomPage() {
  return <ZoneLanding zone={getBayEvidenceZone("newsroom")} />;
}
