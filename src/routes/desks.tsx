import { createFileRoute, Link } from "@tanstack/react-router";
import { EDITORIAL_DESKS, EDITORIAL_REVIEW_QUEUE, OPEN_MEDIA } from "@/lib/editorial-desks";

export const Route = createFileRoute("/desks")({
  head: () => ({
    meta: [
      { title: "Editorial Desks · Bay Evidence" },
      { name: "description", content: "Six accountability desks covering housing, public money, land, government performance, institutional power, environment, infrastructure, and surveillance across the Bay Area." },
    ],
  }),
  component: DesksPage,
});

function DesksPage() {
  return (
    <main>
      <header className="border-b border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="stone-section-kicker">Editorial structure</div>
          <h1 className="mt-4 max-w-5xl font-serif text-5xl leading-[0.98] md:text-7xl">Six desks for investigating the Bay Area</h1>
          <p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed text-muted-foreground">
            Each desk maintains its own questions, source systems, recurring publications, evidence standards, reporting queue, and public record.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/editorial-review" className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Open editorial review</Link>
            <Link to="/media-library" className="border border-primary px-4 py-2 text-sm font-semibold text-primary">Open media library</Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {EDITORIAL_DESKS.map((desk, index) => {
            const active = EDITORIAL_REVIEW_QUEUE.filter((item) => item.desk === desk.slug).length;
            return (
              <Link
                key={desk.slug}
                to="/desks/$slug"
                params={{ slug: desk.slug }}
                className="group flex min-h-[28rem] flex-col bg-background p-7 transition-colors hover:bg-[var(--stone-olive-soft)]"
              >
                <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
                  <span>Desk {String(index + 1).padStart(2, "0")}</span>
                  <span>{active} active review{active === 1 ? "" : "s"}</span>
                </div>
                <h2 className="mt-8 font-serif text-4xl leading-[1.02]">{desk.name}</h2>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{desk.scope}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {desk.beats.slice(0, 5).map((beat) => (
                    <span key={beat} className="border border-border px-2 py-1 text-xs text-foreground/75">{beat}</span>
                  ))}
                </div>
                <div className="mt-auto border-t border-border pt-5 text-sm font-semibold text-[var(--stone-olive-dark)] group-hover:underline">
                  Enter desk →
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1fr_1fr] md:py-16">
          <div>
            <div className="stone-section-kicker">Shared method</div>
            <h2 className="mt-4 font-serif text-4xl">One record across every desk</h2>
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {["Define the question and responsible institution", "Locate primary records and controlling definitions", "Resolve people, organizations, vendors, programs, and places", "Compare claims across time, money, geography, and outcome", "Publish findings, limits, responses, and unresolved questions"].map((step, index) => (
              <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-4 py-4">
                <span className="font-mono text-xs text-[var(--stone-olive-dark)]">0{index + 1}</span>
                <span className="font-serif text-lg leading-snug">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="stone-section-kicker">Research capacity</div>
            <h2 className="mt-4 font-serif text-4xl">Reporting develops in public</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              The editorial review publishes the question, present evidence, missing records, proposed formats, urgency, and reporting status. Leads change as records and events change.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 border-l border-border pl-8">
            <div><div className="font-serif text-4xl">{EDITORIAL_REVIEW_QUEUE.length}</div><div className="mt-1 text-xs text-muted-foreground">active reviews</div></div>
            <div><div className="font-serif text-4xl">{OPEN_MEDIA.length}</div><div className="mt-1 text-xs text-muted-foreground">rights-checked media</div></div>
          </div>
        </div>
      </section>
    </main>
  );
}
