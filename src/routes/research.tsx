import { createFileRoute } from "@tanstack/react-router";
import { SOURCES } from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research · BAHEC" },
      { name: "description", content: "Peer-reviewed scholarship and university/institutional policy research on Bay Area and California homelessness." },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  const peer = SOURCES.filter((s) => s.medium === "peer-reviewed");
  const institutional = SOURCES.filter(
    (s) => s.position === "university-research" && s.medium !== "peer-reviewed",
  );

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Peer-reviewed & institutional research"
        lede="Studies from PLOS, JAMA, PubMed Central, UCSF BHHI, Terner Center, SIEPR, and other university research groups."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="mb-4 font-serif text-2xl">Peer-reviewed articles</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {peer.map((s) => (
            <SourceCard key={s.id} source={s} />
          ))}
        </div>

        <h2 className="mt-12 mb-4 font-serif text-2xl">University & institutional reports</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {institutional.map((s) => (
            <SourceCard key={s.id} source={s} />
          ))}
        </div>
      </div>
    </>
  );
}
