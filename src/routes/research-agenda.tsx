import { createFileRoute } from "@tanstack/react-router";
import agenda from "../../RESEARCH_AGENDA.md?raw";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/research-agenda")({
  head: () => ({
    meta: [
      { title: "Research Agenda · Bay Evidence" },
      {
        name: "description",
        content:
          "Proposed and in-development Bay Evidence investigations, clearly separated from published findings.",
      },
    ],
  }),
  component: ResearchAgenda,
});

function ResearchAgenda() {
  const sections = agenda.split(/^## /m).slice(1);
  return (
    <>
      <PageHeader
        eyebrow="Work in development"
        title="Research Agenda"
        lede="Scopes under development. These entries are not published findings and carry no estimated completion date."
      />
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="divide-y divide-border border-y-2 border-[var(--stone-ink)]">
          {sections.map((section) => {
            const [title, ...body] = section.trim().split("\n");
            return (
              <article key={title} className="py-6">
                <h2 className="font-serif text-2xl">{title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {body.join(" ").trim()}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
