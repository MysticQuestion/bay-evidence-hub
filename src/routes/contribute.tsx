import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, MethodCallout } from "@/components/editorial";
import {
  SUBMISSION_TYPES,
  SUBMISSION_TYPE_LABELS,
  SUBMISSION_TYPE_DESCRIPTIONS,
  BAY_AREA_COUNTIES,
  type PublicSubmission,
  type SubmissionType,
  type BayAreaCounty,
} from "@/lib/community/submission-schema";
import { submitCommunityInput } from "@/lib/community/submission.functions";

export const Route = createFileRoute("/contribute")({
  head: () => ({
    meta: [
      { title: "Community Input · Bay Evidence" },
      {
        name: "description",
        content:
          "Suggest a source, report a change, add context, or submit a lived experience note. All submissions enter a moderated review process — they do not automatically become verified evidence.",
      },
    ],
  }),
  component: ContributePage,
});

type FormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; submissionId: string; message: string }
  | { status: "error"; error: string; fieldErrors?: Record<string, string> };

const EMPTY_FORM: Omit<PublicSubmission, "_pot"> = {
  submissionType: "suggest-source",
  title: "",
  description: "",
  url: "",
  county: "Not county-specific",
  city: "",
  relatedQuestion: "",
  relatedSourceId: "",
  contactEmail: "",
  permissionToFollowUp: false,
  language: "",
};

function ContributePage() {
  const [form, setForm] = useState<Omit<PublicSubmission, "_pot">>(EMPTY_FORM);
  const [pot, setPot] = useState(""); // honeypot
  const [formState, setFormState] = useState<FormState>({ status: "idle" });

  function update<K extends keyof typeof EMPTY_FORM>(key: K, value: (typeof EMPTY_FORM)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormState({ status: "submitting" });
    try {
      const result = await submitCommunityInput({ data: { ...form, _pot: pot } });
      if (result.ok) {
        setFormState({
          status: "success",
          submissionId: result.submissionId,
          message: result.message,
        });
        setForm(EMPTY_FORM);
      } else {
        setFormState({ status: "error", error: result.error, fieldErrors: result.fieldErrors });
      }
    } catch {
      setFormState({
        status: "error",
        error: "A network error occurred. Please try again.",
      });
    }
  }

  const fieldError = (key: string) =>
    formState.status === "error" ? formState.fieldErrors?.[key] : undefined;

  const isSubmitting = formState.status === "submitting";

  return (
    <>
      <PageHeader
        eyebrow="Community Input"
        title="Help improve Bay Evidence"
        lede="Suggest a source, report a change, fill a data gap, or share lived experience knowledge. All submissions enter an editorial review process. They do not automatically become verified evidence."
      />

      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
          {/* Form */}
          <div>
            {formState.status === "success" ? (
              <SuccessPanel
                submissionId={formState.submissionId}
                message={formState.message}
                onReset={() => setFormState({ status: "idle" })}
              />
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Community input form">
                {/* Honeypot — hidden from real users, filled by bots */}
                <div aria-hidden="true" className="absolute -left-[9999px] overflow-hidden">
                  <label htmlFor="website-url">Website (leave blank)</label>
                  <input
                    id="website-url"
                    name="website-url"
                    type="text"
                    autoComplete="off"
                    tabIndex={-1}
                    value={pot}
                    onChange={(e) => setPot(e.target.value)}
                  />
                </div>

                <fieldset className="mb-8 border border-border p-6">
                  <legend className="small-caps px-2 text-xs text-brick">Submission type</legend>
                  <p className="mb-4 text-xs text-muted-foreground">
                    Select the type that best describes what you are contributing.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {SUBMISSION_TYPES.map((type) => (
                      <label
                        key={type}
                        className={`flex cursor-pointer flex-col gap-1 border p-3 text-sm transition-colors ${
                          form.submissionType === type
                            ? "border-brick bg-brick-soft"
                            : "border-border bg-background hover:border-brick/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="submissionType"
                          value={type}
                          checked={form.submissionType === type}
                          onChange={() => update("submissionType", type as SubmissionType)}
                          className="sr-only"
                        />
                        <span className="font-semibold">{SUBMISSION_TYPE_LABELS[type]}</span>
                        <span className="text-xs text-muted-foreground">
                          {SUBMISSION_TYPE_DESCRIPTIONS[type]}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mb-8 grid gap-6">
                  <FormField
                    id="title"
                    label="Title"
                    required
                    hint="A concise, descriptive title for your submission (5–200 characters)."
                    error={fieldError("title")}
                  >
                    <input
                      id="title"
                      type="text"
                      maxLength={200}
                      required
                      value={form.title}
                      onChange={(e) => update("title", e.target.value)}
                      className="form-input"
                      aria-describedby="title-hint"
                      disabled={isSubmitting}
                    />
                  </FormField>

                  <FormField
                    id="description"
                    label="Description"
                    required
                    hint="Describe the source, change, gap, or context you are contributing. Be specific. Include dates, organizations, geography, and methodology notes when relevant (20–3000 characters)."
                    error={fieldError("description")}
                  >
                    <textarea
                      id="description"
                      maxLength={3000}
                      required
                      rows={6}
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      className="form-input resize-y"
                      aria-describedby="description-hint"
                      disabled={isSubmitting}
                    />
                    <div className="mt-1 text-right font-mono text-xs text-muted-foreground">
                      {form.description.length}/3000
                    </div>
                  </FormField>

                  <FormField
                    id="url"
                    label="URL"
                    hint="A link to the source, document, dataset, or webpage you are referencing (optional, but strongly encouraged for source suggestions)."
                    error={fieldError("url")}
                  >
                    <input
                      id="url"
                      type="url"
                      maxLength={2048}
                      value={form.url}
                      onChange={(e) => update("url", e.target.value)}
                      placeholder="https://"
                      className="form-input font-mono text-sm"
                      aria-describedby="url-hint"
                      disabled={isSubmitting}
                    />
                  </FormField>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <FormField
                      id="county"
                      label="County"
                      required
                      hint="The Bay Area county most relevant to this submission."
                      error={fieldError("county")}
                    >
                      <select
                        id="county"
                        required
                        value={form.county}
                        onChange={(e) => update("county", e.target.value as BayAreaCounty)}
                        className="form-input"
                        aria-describedby="county-hint"
                        disabled={isSubmitting}
                      >
                        {BAY_AREA_COUNTIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </FormField>

                    <FormField
                      id="city"
                      label="City or jurisdiction"
                      hint="Optional: specific city, neighborhood, or service area."
                      error={fieldError("city")}
                    >
                      <input
                        id="city"
                        type="text"
                        maxLength={100}
                        value={form.city}
                        onChange={(e) => update("city", e.target.value)}
                        className="form-input"
                        aria-describedby="city-hint"
                        disabled={isSubmitting}
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="relatedSourceId"
                    label="Related Bay Evidence source ID"
                    hint="Optional: if this submission relates to an existing Bay Evidence record, enter its ID (e.g. BE-SRC-001)."
                    error={fieldError("relatedSourceId")}
                  >
                    <input
                      id="relatedSourceId"
                      type="text"
                      maxLength={50}
                      value={form.relatedSourceId}
                      onChange={(e) => update("relatedSourceId", e.target.value)}
                      className="form-input font-mono text-sm"
                      aria-describedby="relatedSourceId-hint"
                      disabled={isSubmitting}
                    />
                  </FormField>
                </div>

                <fieldset className="mb-8 border border-border p-6">
                  <legend className="small-caps px-2 text-xs text-brick">Contact (optional)</legend>
                  <p className="mb-4 text-xs text-muted-foreground">
                    You may submit anonymously. Contact information is used only for editorial
                    follow-up and is never published or shared.
                  </p>
                  <div className="grid gap-6">
                    <FormField
                      id="contactEmail"
                      label="Email address"
                      hint="Optional. Used only if the editorial team has questions about your submission."
                      error={fieldError("contactEmail")}
                    >
                      <input
                        id="contactEmail"
                        type="email"
                        maxLength={254}
                        value={form.contactEmail}
                        onChange={(e) => update("contactEmail", e.target.value)}
                        className="form-input"
                        aria-describedby="contactEmail-hint"
                        disabled={isSubmitting}
                        autoComplete="email"
                      />
                    </FormField>

                    <div className="flex items-start gap-3">
                      <input
                        id="permissionToFollowUp"
                        type="checkbox"
                        checked={form.permissionToFollowUp}
                        onChange={(e) => update("permissionToFollowUp", e.target.checked)}
                        className="mt-1 h-4 w-4 rounded-none border-border accent-brick"
                        disabled={isSubmitting}
                      />
                      <label htmlFor="permissionToFollowUp" className="text-sm leading-relaxed">
                        Bay Evidence may contact me for follow-up questions about this submission.
                      </label>
                    </div>
                  </div>
                </fieldset>

                <div className="mb-8 rounded-none border border-brick-soft bg-brick-soft/50 p-4 text-xs leading-relaxed text-foreground/80">
                  <strong>Safety and privacy notice.</strong> Do not include personal identifying
                  information about yourself or others (addresses, phone numbers, full names of
                  private individuals) unless it is already part of a public record. Do not submit
                  information that could endanger someone. Bay Evidence will screen submissions for
                  PII and doxxing risks before any editorial review.
                </div>

                {formState.status === "error" && (
                  <div
                    role="alert"
                    className="mb-6 border border-destructive bg-destructive/10 p-4 text-sm text-destructive"
                  >
                    {formState.error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="border border-brick bg-brick px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-brick/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting…" : "Submit for review"}
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 text-sm">
            <MethodCallout>
              <strong>Editorial firewall.</strong> Community submissions never automatically become
              verified evidence. All submissions enter a separate moderation queue:
              <ol className="mt-3 list-decimal space-y-1 pl-4 text-xs">
                <li>Spam and rate-limit checks</li>
                <li>PII and doxxing screening</li>
                <li>Duplicate detection</li>
                <li>Relevance triage</li>
                <li>Human editorial review</li>
                <li>Optional corroboration</li>
                <li>Approved as lead / context / lived experience</li>
              </ol>
            </MethodCallout>

            <div className="border border-border p-4">
              <div className="small-caps mb-2 text-xs text-brick">What submissions become</div>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>
                  <span className="font-mono text-xs font-semibold text-foreground">
                    COMMUNITY LEAD
                  </span>{" "}
                  — A source or data point the editorial team will investigate.
                </li>
                <li>
                  <span className="font-mono text-xs font-semibold text-foreground">
                    COMMUNITY CONTEXT
                  </span>{" "}
                  — Local knowledge added as context to an existing record.
                </li>
                <li>
                  <span className="font-mono text-xs font-semibold text-foreground">
                    LIVED EXPERIENCE
                  </span>{" "}
                  — First-person testimony, distinguished from administrative data.
                </li>
                <li>
                  <span className="font-mono text-xs font-semibold text-foreground">
                    PENDING REVIEW
                  </span>{" "}
                  — Received, not yet cleared for any public display.
                </li>
                <li>
                  <span className="font-mono text-xs font-semibold text-foreground">
                    NOT PUBLISHED
                  </span>{" "}
                  — Rejected or not eligible for public display.
                </li>
              </ul>
            </div>

            <div className="border border-border p-4 text-xs text-muted-foreground">
              <div className="small-caps mb-2 text-brick">What we will not publish</div>
              <ul className="list-disc space-y-1 pl-4">
                <li>Personal identifying information</li>
                <li>Precise locations of individuals</li>
                <li>Harassment or threats</li>
                <li>Unsubstantiated allegations</li>
                <li>Spam or commercial content</li>
              </ul>
              <p className="mt-3">
                See{" "}
                <a href="/moderation-policy" className="text-brick hover:underline">
                  moderation policy
                </a>{" "}
                for the full framework.
              </p>
            </div>

            <div className="border border-border p-4 text-xs text-muted-foreground">
              <div className="small-caps mb-2 text-brick">Anonymous submission</div>
              <p>
                You do not need to create an account or provide personal information to submit.
                Anonymous submissions are accepted.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function FormField({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">
        {label}
        {required && (
          <span className="ml-1 text-brick" aria-label="required">
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-2 text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p role="alert" className="mt-1 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessPanel({
  submissionId,
  message,
  onReset,
}: {
  submissionId: string;
  message: string;
  onReset: () => void;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="border border-border bg-muted/20 p-8 text-center"
    >
      <div className="small-caps mb-2 text-xs text-brick">Submission received</div>
      <p className="text-sm leading-relaxed text-foreground">{message}</p>
      <p className="mt-4 font-mono text-xs text-muted-foreground">Reference: {submissionId}</p>
      <button
        onClick={onReset}
        className="mt-6 border border-border px-4 py-2 text-sm hover:border-brick hover:text-brick focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
      >
        Submit another
      </button>
    </div>
  );
}
