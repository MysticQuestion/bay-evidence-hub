import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import {
  COMMUNITY_FIREWALL_STEPS,
  COMMUNITY_INPUT_PRINCIPLES,
  COMMUNITY_SUBMISSION_TYPES,
  createCommunitySubmissionId,
  validateCommunityDraft,
  type CommunitySubmissionDraft,
} from "@/lib/community-input";

export const Route = createFileRoute("/community-input")({
  head: () => ({
    meta: [
      { title: "Community Input · Bay Evidence" },
      {
        name: "description",
        content:
          "Suggest a source, report a change, add context, identify a data gap, or share a lived-experience note for moderated review by Bay Evidence.",
      },
    ],
  }),
  component: CommunityInputPage,
});

const COUNTIES = [
  "Regional / multiple counties",
  "Alameda County",
  "Contra Costa County",
  "Marin County",
  "Napa County",
  "San Francisco",
  "San Mateo County",
  "Santa Clara County",
  "Solano County",
  "Sonoma County",
  "Outside the nine-county Bay Area",
] as const;

const TYPE_LABELS: Record<(typeof COMMUNITY_SUBMISSION_TYPES)[number], string> = {
  SUGGEST_SOURCE: "Suggest a source",
  REPORT_CHANGE: "Report a change",
  ADD_CONTEXT: "Add context to the evidence record",
  REPORT_DATA_GAP: "Report a data gap",
  LIVED_EXPERIENCE_NOTE: "Share a lived-experience note",
  COUNTY_SUBMISSION: "Send county-specific evidence or context",
};

const EMPTY_DRAFT: CommunitySubmissionDraft = {
  submissionType: "SUGGEST_SOURCE",
  title: "",
  url: "",
  description: "",
  county: "",
  cityOrJurisdiction: "",
  relatedQuestion: "",
  relatedRecordId: "",
  suggestedEvidenceType: "",
  contactEmail: "",
  permissionToFollowUp: false,
  language: "English",
  safetyAcknowledged: false,
};

function CommunityInputPage() {
  const [draft, setDraft] = useState<CommunitySubmissionDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<string[]>([]);
  const [preparedPacket, setPreparedPacket] = useState<string | null>(null);

  const completeness = useMemo(() => {
    const checks = [draft.title.trim(), draft.description.trim(), draft.county, draft.safetyAcknowledged ? "yes" : ""];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [draft]);

  function update<K extends keyof CommunitySubmissionDraft>(key: K, value: CommunitySubmissionDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setPreparedPacket(null);
  }

  function prepareForReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateCommunityDraft(draft);
    setErrors(validation);
    if (validation.length > 0) return;

    const packet = {
      schemaVersion: "1.0.0",
      submissionId: createCommunitySubmissionId(),
      submittedAt: new Date().toISOString(),
      sourceChannel: "WEB_FORM",
      provenanceTag: "COMMUNITY_SUBMITTED",
      editorialState: "PENDING_REVIEW",
      relevanceState: "UNASSESSED",
      ...draft,
      notice:
        "This packet has been prepared locally for moderated intake. It has not been added to the authoritative evidence corpus and has not been classified as verified evidence.",
    };
    setPreparedPacket(JSON.stringify(packet, null, 2));
  }

  function downloadPacket() {
    if (!preparedPacket) return;
    const parsed = JSON.parse(preparedPacket) as { submissionId: string };
    const blob = new Blob([preparedPacket], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${parsed.submissionId}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <PageHeader
        eyebrow="Community evidence desk"
        title="Tell us what the record is missing"
        lede="Suggest a source. Report a change. Add local context. Identify a gap. Share lived experience without pretending personal testimony and administrative data are the same kind of evidence."
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="civic-signal-panel grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <div className="evidence-stamp">COMMUNITY INPUT · MODERATED</div>
            <h2 className="mt-4 max-w-2xl font-serif text-3xl leading-tight">
              Community knowledge can strengthen the evidence base without bypassing the evidence standard.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/80">
              Every submission belongs to a separate intake lane. Community material can become a research lead, context note, correction request, or source candidate only after review. It cannot write directly into the 127-record historical corpus.
            </p>
          </div>
          <div className="border-l border-border pl-6">
            <div className="small-caps text-xs text-brick">Current implementation state</div>
            <div className="mt-2 font-mono text-sm">SCHEMA READY · SAFE INTAKE BASE</div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              The moderation schema and public form are operational. Until reviewed persistence is connected, this page prepares a local JSON submission packet; it does not silently transmit personal information or write to the corpus.
            </p>
          </div>
        </section>

        <div className="mt-12 grid gap-12 xl:grid-cols-[minmax(0,1fr)_23rem]">
          <form onSubmit={prepareForReview} className="space-y-8" noValidate>
            <section>
              <div className="small-caps text-xs text-brick">01 · What are you contributing?</div>
              <div className="mt-4 grid gap-px border border-border bg-border sm:grid-cols-2">
                {COMMUNITY_SUBMISSION_TYPES.map((type) => (
                  <label key={type} className="flex cursor-pointer gap-3 bg-background p-4 hover:bg-muted/35">
                    <input
                      type="radio"
                      name="submissionType"
                      value={type}
                      checked={draft.submissionType === type}
                      onChange={() => update("submissionType", type)}
                      className="mt-1 accent-current"
                    />
                    <span>
                      <span className="block font-serif text-lg">{TYPE_LABELS[type]}</span>
                      <span className="mt-1 block font-mono text-[10px] text-muted-foreground">{type}</span>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            <section className="space-y-5">
              <div className="small-caps text-xs text-brick">02 · Describe it</div>
              <Field label="Short descriptive title" required>
                <input
                  value={draft.title}
                  onChange={(event) => update("title", event.target.value.slice(0, 180))}
                  maxLength={180}
                  className="evidence-input"
                  placeholder="Example: 2026 shelter closure notice not reflected in county profile"
                />
              </Field>

              <Field label="Source URL, when relevant">
                <input
                  type="url"
                  value={draft.url}
                  onChange={(event) => update("url", event.target.value.slice(0, 1200))}
                  maxLength={1200}
                  className="evidence-input"
                  placeholder="https://"
                />
              </Field>

              <Field label="What should Bay Evidence know?" required note="Do not include Social Security numbers, medical record numbers, precise private sleeping locations, or identifying information about another person without consent.">
                <textarea
                  value={draft.description}
                  onChange={(event) => update("description", event.target.value.slice(0, 6000))}
                  maxLength={6000}
                  rows={8}
                  className="evidence-input min-h-48 resize-y"
                  placeholder="Describe the evidence, change, context, disagreement, or missing question. Explain how you know what you know and what could corroborate it."
                />
                <div className="mt-1 text-right font-mono text-[10px] text-muted-foreground">{draft.description.length}/6000</div>
              </Field>
            </section>

            <section className="space-y-5">
              <div className="small-caps text-xs text-brick">03 · Place it in context</div>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="County or scope" required>
                  <select value={draft.county} onChange={(event) => update("county", event.target.value)} className="evidence-input">
                    <option value="">Choose scope</option>
                    {COUNTIES.map((county) => <option key={county} value={county}>{county}</option>)}
                  </select>
                </Field>
                <Field label="City or jurisdiction">
                  <input value={draft.cityOrJurisdiction} onChange={(event) => update("cityOrJurisdiction", event.target.value.slice(0, 160))} maxLength={160} className="evidence-input" />
                </Field>
                <Field label="Related question">
                  <input value={draft.relatedQuestion} onChange={(event) => update("relatedQuestion", event.target.value.slice(0, 280))} maxLength={280} className="evidence-input" placeholder="What question does this help answer?" />
                </Field>
                <Field label="Related corpus record ID">
                  <input value={draft.relatedRecordId} onChange={(event) => update("relatedRecordId", event.target.value.slice(0, 80))} maxLength={80} className="evidence-input" placeholder="Optional" />
                </Field>
              </div>
            </section>

            <section className="space-y-5">
              <div className="small-caps text-xs text-brick">04 · Optional follow-up</div>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Contact email" note="Optional. Never displayed publicly.">
                  <input type="email" value={draft.contactEmail} onChange={(event) => update("contactEmail", event.target.value.slice(0, 320))} maxLength={320} className="evidence-input" />
                </Field>
                <Field label="Language">
                  <input value={draft.language} onChange={(event) => update("language", event.target.value.slice(0, 80))} maxLength={80} className="evidence-input" />
                </Field>
              </div>
              <label className="flex gap-3 border-y border-border py-4 text-sm">
                <input type="checkbox" checked={draft.permissionToFollowUp} onChange={(event) => update("permissionToFollowUp", event.target.checked)} className="mt-1 accent-current" />
                <span>Bay Evidence may contact me about this submission when contact information is provided.</span>
              </label>
              <label className="flex gap-3 border-y border-border py-4 text-sm">
                <input type="checkbox" checked={draft.safetyAcknowledged} onChange={(event) => update("safetyAcknowledged", event.target.checked)} className="mt-1 accent-current" />
                <span>I understand that submissions must not dox, threaten, harass, or expose sensitive personal information or precise private locations.</span>
              </label>
            </section>

            {errors.length > 0 && (
              <section aria-live="polite" className="border-l-4 border-destructive bg-muted/30 p-4">
                <div className="small-caps text-xs text-destructive">Review needed</div>
                <ul className="mt-2 space-y-1 text-sm">
                  {errors.map((error) => <li key={error}>• {error}</li>)}
                </ul>
              </section>
            )}

            <div className="flex flex-wrap items-center gap-4 border-t border-border pt-6">
              <button type="submit" className="signal-button">Prepare moderated intake packet</button>
              <span className="font-mono text-xs text-muted-foreground">Draft completeness {completeness}%</span>
            </div>

            {preparedPacket && (
              <section className="border border-border bg-card p-5" aria-live="polite">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="evidence-stamp">PENDING_REVIEW · NOT VERIFIED EVIDENCE</div>
                    <h2 className="mt-3 font-serif text-2xl">Submission packet prepared</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      The packet is ready for the persistence and moderation pipeline. Downloading it does not publish it or add it to the authoritative corpus.
                    </p>
                  </div>
                  <button type="button" onClick={downloadPacket} className="signal-button-secondary">Download JSON packet</button>
                </div>
              </section>
            )}
          </form>

          <aside className="space-y-8 xl:sticky xl:top-6 xl:self-start">
            <section className="document-stamp-panel">
              <div className="evidence-stamp">EDITORIAL FIREWALL</div>
              <ol className="mt-5 space-y-0">
                {COMMUNITY_FIREWALL_STEPS.map((step, index) => (
                  <li key={step} className="grid grid-cols-[2rem_1fr] border-b border-border py-3 text-sm last:border-b-0">
                    <span className="font-mono text-[10px] text-brick">{String(index + 1).padStart(2, "0")}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <div className="small-caps text-xs text-brick">Community input principles</div>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {COMMUNITY_INPUT_PRINCIPLES.map((principle) => (
                  <li key={principle} className="py-3 text-xs leading-relaxed text-muted-foreground">{principle}</li>
                ))}
              </ul>
            </section>

            <section className="border border-border p-5">
              <div className="small-caps text-xs text-brick">Need immediate assistance?</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Community Input is not an emergency response channel and is not monitored as a crisis line.
              </p>
              <Link to="/get-help" className="mt-4 inline-block font-semibold text-brick hover:underline">Open Get Help →</Link>
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}

function Field({ label, required, note, children }: { label: string; required?: boolean; note?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="small-caps text-xs text-foreground">
        {label}{required ? " *" : ""}
      </span>
      {note && <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{note}</span>}
      <div className="mt-2">{children}</div>
    </label>
  );
}
