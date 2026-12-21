import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { MONTHLY_EVIDENCE_LETTERS } from "@/lib/monthly-letters";
import { NewsletterSignupCard } from "@/components/newsletter-signup";

export const Route = createFileRoute("/digests")({
  head: () => ({
    meta: [
      { title: "Monthly Evidence Digest Letters · Bay Evidence" },
      {
        name: "description",
        content:
          "Archive of automated and finalized Bay Evidence Monthly Evidence Digest Letters reconciling homelessness, shelter, housing, and public-spending developments across Alameda, Contra Costa, and San Francisco counties.",
      },
    ],
  }),
  component: DigestsRoute,
});

function DigestsRoute() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isChild = pathname.replace(/\/$/, "") !== "/digests";
  if (isChild) return <Outlet />;
  return <DigestsIndexPage />;
}

function DigestsIndexPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bay Evidence Monthly Letters"
        title="Monthly Evidence Digest Archive"
        lede="Monthly syntheses reconciling primary-record investigations, weekly three-county briefs, appropriations, contracts, litigation, and open evidentiary questions."
      />
      <main className="mx-auto max-w-6xl space-y-12 px-6 py-10 md:py-14">
        <div className="divide-y divide-border border-y border-border">
          {MONTHLY_EVIDENCE_LETTERS.map((letter) => (
            <article
              key={letter.period}
              className="grid gap-6 py-8 md:grid-cols-[11rem_1fr_13rem] md:items-start"
            >
              <div>
                <div className="font-serif text-2xl">{letter.periodLabel}</div>
                <div className="mt-1 inline-block border border-brick px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brick">
                  {letter.statusLabel}
                </div>
              </div>
              <div>
                <h2 className="font-serif text-3xl leading-tight">
                  <a href={`/digests/${letter.period}`} className="hover:underline">
                    {letter.title}
                  </a>
                </h2>
                <p className="mt-2 font-serif text-base italic text-muted-foreground">
                  {letter.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                  {letter.editorSynthesis}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href={`/digests/${letter.period}`}
                  className="border border-primary bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  Read Monthly Letter →
                </a>
                <Link
                  to="/newsletters"
                  className="border border-border px-4 py-2 text-center text-xs hover:border-primary"
                >
                  All newsletters &amp; PDFs
                </Link>
              </div>
            </article>
          ))}
        </div>

        <NewsletterSignupCard sourcePath="/digests" />
      </main>
    </>
  );
}
