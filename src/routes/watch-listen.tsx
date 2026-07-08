import { createFileRoute } from "@tanstack/react-router";
import { SOURCES } from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/watch-listen")({
  head: () => ({
    meta: [
      { title: "Watch / Listen · BAHEC" },
      { name: "description", content: "Documentaries, video, TV, podcasts, radio, and audio reporting on Bay Area homelessness." },
    ],
  }),
  component: WatchListenPage,
});

function WatchListenPage() {
  const items = SOURCES.filter((s) =>
    ["documentary", "video", "podcast", "radio"].includes(s.medium),
  );

  return (
    <>
      <PageHeader
        eyebrow="Watch / Listen"
        title="Documentary, video, podcast, and radio"
        lede="Long-form documentary and audio reporting sit at a different point on the evidence hierarchy than peer-reviewed research. Tier and institutional position labels apply."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        {items.length === 0 ? (
          <p className="rounded-sm border border-dashed border-border p-8 text-sm text-muted-foreground">
            No documentary, video, podcast, or radio records are indexed yet.
            The data model supports these media; suggest sources for future
            audit passes.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((s) => (
              <SourceCard key={s.id} source={s} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
