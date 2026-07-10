import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";

export const Route = createFileRoute("/editorial")({
  head: () => ({
    meta: [
      { title: "Editorial — Evidence Brief, Bay Systems Review, Week in Evidence" },
      { name: "description", content: "Bay Evidence's publishing formats: Evidence Brief (short analytical interpretation), Bay Systems Review (longer institutional investigation), and Week in Evidence (systematic weekly digest)." },
      { property: "og:title", content: "Editorial · Bay Evidence" },
      { property: "og:description", content: "Publishing formats connected to the evidence graph — not a blog." },
    ],
  }),
  component: EditorialIndex,
});

const FORMATS = [
  {
    name: "Evidence Brief",
    kicker: "Short analytical interpretation of new research",
    body: "A single peer-reviewed study, audit, or dataset unpacked in context — what it says, what it does not, and how it fits the existing evidence.",
  },
  {
    name: "Bay Systems Review",
    kicker: "Longer institutional investigation",
    body: "Multi-source institutional investigations of spending, programs, contracts, and outcomes across the nine counties.",
  },
  {
    name: "Week in Evidence",
    kicker: "Systematic weekly digest",
    body: "Datasets released, reports published, contracts awarded, hearings held, policy changes enacted, lawsuits filed, audits concluded, research indexed, and significant journalism.",
  },
];

function EditorialIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title="Editorial"
        lede="Bay Evidence's publishing formats are connected to the evidence graph — every piece cites its primary sources and links into the corpus."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Not a blog">
          Editorial pieces exist to interpret and connect the record — not to
          opine outside it. Every claim in an Evidence Brief or Bay Systems
          Review is anchored to a primary source in the corpus.
        </MethodCallout>

        <SectionHeading title="Formats" />
        <ul className="grid gap-4 md:grid-cols-3">
          {FORMATS.map((f) => (
            <li key={f.name} className="catalog-card">
              <div className="small-caps text-xs text-brick">{f.kicker}</div>
              <div className="mt-2 font-serif text-lg text-foreground">{f.name}</div>
              <p className="mt-2 text-sm text-foreground/85">{f.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 rule-top pt-6 text-sm text-muted-foreground">
          The first Evidence Briefs and Bay Systems Reviews are in preparation.
          In the interim, the{" "}
          <Link to="/corpus" className="text-brick hover:underline">Research corpus</Link>{" "}
          is Bay Evidence's long-form interpretive layer.
        </div>
      </div>
    </>
  );
}
