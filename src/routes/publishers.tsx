import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/publishers")({
  head: () => ({ meta: [{ title: "Institutions and Publishers · Bay Evidence" }] }),
  component: PublishersPage,
});

function PublishersPage() {
  const publishers = [...new Set(PUBLIC_CORPUS_RECORDS.map((record) => record.publisher))]
    .map((publisher) => {
      const records = PUBLIC_CORPUS_RECORDS.filter((record) => record.publisher === publisher);
      const jurisdictions = [
        ...new Set(records.flatMap((record) => record.jurisdiction.split("; "))),
      ];
      const years = records.map((record) => record.year).sort((a, b) => a - b);
      return { publisher, records, jurisdictions, years };
    })
    .sort((a, b) => a.publisher.localeCompare(b.publisher));

  return (
    <>
      <PageHeader
        eyebrow="Institutions and Publishers"
        title="Who produced the evidence"
        lede="Government agencies, auditors, universities, research centers, policy organizations, courts, newsrooms, broadcasters, and documentary publishers represented in Bay Evidence."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {publishers.map((item) => (
            <article
              key={item.publisher}
              className="grid gap-4 py-5 md:grid-cols-[20rem_8rem_1fr_8rem]"
            >
              <h2 className="font-serif text-xl leading-snug">{item.publisher}</h2>
              <div className="text-sm text-muted-foreground">
                {item.records.length} source{item.records.length === 1 ? "" : "s"}
              </div>
              <div className="text-sm leading-relaxed text-muted-foreground">
                {item.jurisdictions.join(" · ")}
              </div>
              <div className="font-mono text-[10px] text-muted-foreground">
                {item.years[0]}–{item.years[item.years.length - 1]}
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
