import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { PageHeader } from "@/components/editorial";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";

export const Route = createFileRoute("/questions/$slug")({
  head: ({ params }) => {
    const item = QUESTION_PATHWAYS.find((question) => question.slug === params.slug);
    return {
      meta: [
        { title: `${item?.question ?? "Research question"} · Bay Evidence` },
        {
          name: "description",
          content: item
            ? `Bay Evidence research pathway for: ${item.question}`
            : "Bay Evidence research question.",
        },
      ],
      links: [{ rel: "canonical", href: `/questions/${params.slug}` }],
    };
  },
  component: ResearchQuestionPage,
});

const DESTINATIONS: Record<string, Array<[string, string, string]>> = {
  "how-many-people": [
    ["Data", "/data", "Counts, indicators, comparisons, and methodology-aware trend work."],
    ["Places", "/counties", "County-level evidence for Alameda, San Francisco, and Contra Costa."],
    [
      "Library",
      "/library",
      "Count reports, HMIS/PIT material, research, audits, and source documents.",
    ],
  ],
  "where-money-goes": [
    [
      "Follow the Money",
      "/follow-the-money",
      "Framework + partial ledger for appropriations, contracts, vendors, capacity, and outcomes.",
    ],
    ["Primary documents", "/documents", "Budgets, contracts, audits, grants, and agency records."],
    [
      "Reports",
      "/reports",
      "Published analysis connecting expenditures to documented outcomes and unresolved questions.",
    ],
  ],
  "why-people-become-homeless": [
    [
      "Research review",
      "/corpus",
      "Evidence on affordability, displacement, income shocks, disability, violence, and institutional pathways.",
    ],
    ["Library", "/library", "Search the underlying research, data, audits, and journalism."],
    [
      "Places",
      "/counties",
      "Test structural explanations against local housing and system conditions.",
    ],
  ],
  "what-happens-in-system": [
    [
      "Data",
      "/data",
      "Flow, exits, returns, shelter/interim housing, and system performance where data exists.",
    ],
    [
      "Methodology",
      "/methodology",
      "Why placements, exits, retention, and returns cannot be collapsed into one success measure.",
    ],
    [
      "Library",
      "/library",
      "Underlying system-performance reports, evaluations, and public records.",
    ],
  ],
};

function ResearchQuestionPage() {
  const { slug } = Route.useParams();
  const item = QUESTION_PATHWAYS.find((question) => question.slug === slug);
  if (!item) throw notFound();

  const destinations = DESTINATIONS[item.slug] ?? [];

  return (
    <>
      <PageHeader
        eyebrow="Research question"
        title={item.question}
        lede="The question is the organizing unit. Datasets, agencies, contracts, studies, and records are evidence inputs—not substitutes for the question itself."
      />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <section className="border-y border-border py-8">
          <div className="small-caps text-xs text-brick">Analytical pathway</div>
          <ol className="mt-5 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {item.path.map((step, index) => (
              <li key={step} className="bg-background p-5">
                <div className="font-mono text-[10px] text-brick">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="mt-3 font-serif text-xl">{step}</div>
              </li>
            ))}
          </ol>
        </section>

        <section className="py-10">
          <div className="small-caps text-xs text-brick">Where to investigate next</div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {destinations.map(([label, to, description]) => (
              <article key={to} className="border-t-2 border-foreground pt-4">
                <h2 className="font-serif text-2xl">{label}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <Link
                  to={to}
                  className="mt-5 inline-block text-sm font-semibold text-brick hover:underline"
                >
                  Open →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Method rule:</strong> stock, flow, inflow, placements,
          durable exits, and returns are different quantities. Bay Evidence does not collapse them
          into a single success metric merely because they appear in the same administrative system.
        </section>
      </main>
    </>
  );
}
