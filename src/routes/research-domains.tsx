import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { RESEARCH_DOMAINS } from "@/lib/research-architecture";

export const Route = createFileRoute("/research-domains")({
  head: () => ({ meta: [{ title: "Research Universe · Bay Evidence" }] }),
  component: ResearchDomainsPage,
});

function ResearchDomainsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Master research universe"
        title="Fifty-nine domains of inquiry"
        lede="The research agenda extends from population measurement and pathways into homelessness through housing markets, service systems, health, justice, fiscal accountability, property, governance, climate exposure, media, methodology, and data quality."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <ol className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_DOMAINS.map((domain, index) => (
            <li key={domain} className="flex min-h-24 gap-4 bg-background p-5">
              <span className="font-mono text-xs text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-lg leading-snug text-foreground">{domain}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-4xl text-sm leading-relaxed text-muted-foreground">
          This registry is an analytical taxonomy, not a claim that all 59 domains currently have
          complete regional data. It exists to structure evidence discovery, indicator development,
          public-record targets, research gaps, and future dashboard work without allowing the most
          visible or politically convenient questions to define the entire research agenda.
        </p>
      </main>
    </>
  );
}
