import { createFileRoute } from "@tanstack/react-router";
import directory from "../../data/public-records/portal-directory.json";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/records")({
  head: () => ({
    meta: [
      { title: "Public Records Desk · Bay Evidence" },
      {
        name: "description",
        content:
          "Verified official starting points, request drafting guidance, and records-preservation workflow for Bay Area public records.",
      },
    ],
  }),
  component: RecordsDesk,
});

function RecordsDesk() {
  return (
    <>
      <PageHeader
        eyebrow="Evidence"
        title="Public Records Desk"
        lede="Find the responsible agency, draft a focused request, track the response, and preserve reviewed productions. Bay Evidence never submits a request for you."
      />
      <div className="mx-auto max-w-6xl px-6 py-10">
        <aside className="border-y border-border bg-[var(--stone-olive-soft)] p-5 text-sm leading-relaxed">
          Do not include unnecessary personal, medical, immigration, disability, precise-location,
          or other sensitive information in a public request portal. A submitted request and its
          attachments may become public.
        </aside>
        <section aria-labelledby="portal-title" className="mt-10">
          <h2 id="portal-title" className="font-serif text-3xl">
            Nine-county directory
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Last reviewed {directory.lastReviewed}. Pending entries are shown so the coverage gap
            remains visible; they are not presented as verified links.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Official public-records starting points for the nine Bay Area counties
              </caption>
              <thead>
                <tr className="border-y-2 border-[var(--stone-ink)]">
                  <th scope="col" className="p-3">
                    County
                  </th>
                  <th scope="col" className="p-3">
                    Starting jurisdiction
                  </th>
                  <th scope="col" className="p-3">
                    System
                  </th>
                  <th scope="col" className="p-3">
                    Verification
                  </th>
                  <th scope="col" className="p-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {directory.jurisdictions.map((entry) => (
                  <tr key={entry.county} className="border-b border-border align-top">
                    <th scope="row" className="p-3 font-semibold">
                      {entry.county}
                    </th>
                    <td className="p-3">
                      {entry.jurisdiction}
                      <div className="mt-1 text-xs text-muted-foreground">{entry.notes}</div>
                    </td>
                    <td className="p-3">{entry.portal}</td>
                    <td className="p-3 font-mono text-[10px] uppercase">
                      {entry.verificationStatus}
                      {entry.lastVerified ? (
                        <>
                          <br />
                          {entry.lastVerified}
                        </>
                      ) : null}
                    </td>
                    <td className="p-3">
                      {entry.instructionsUrl ? (
                        <a
                          href={entry.instructionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[var(--stone-olive-dark)] underline"
                        >
                          Official instructions
                        </a>
                      ) : (
                        <span className="text-muted-foreground">Verification pending</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="mt-12 grid gap-6 md:grid-cols-3">
          <DeskStep title="1. Find the custodian">
            Identify the agency and department that created or maintains the record. Portal vendors
            differ by jurisdiction.
          </DeskStep>
          <DeskStep title="2. Draft and review">
            Use a narrow date range, named record series, useful formats, and a fee-notice request.
            Review before filing.
          </DeskStep>
          <DeskStep title="3. Preserve and assess">
            Log correspondence and productions, inventory files, assess completeness, and separate
            received records from verified evidence.
          </DeskStep>
        </section>
        <section className="mt-12 border-t border-border pt-8">
          <h2 className="font-serif text-3xl">Request help</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Repository templates cover focused requests, contracts and performance, and encampment
            operations. The ledger schema records deadlines, exemptions, productions, completeness,
            appeal status, and public release links without treating an unanswered request as
            evidence.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <a
              href="https://firstamendmentcoalition.org/handbook/california-public-records-act/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--stone-olive-dark)] underline"
            >
              First Amendment Coalition CPRA Primer
            </a>
            <a
              href="https://www.muckrock.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--stone-olive-dark)] underline"
            >
              MuckRock request tools
            </a>
          </div>
        </section>
      </div>
    </>
  );
}

function DeskStep({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="border-t-2 border-[var(--stone-ink)] pt-4">
      <h2 className="font-serif text-xl">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </article>
  );
}
