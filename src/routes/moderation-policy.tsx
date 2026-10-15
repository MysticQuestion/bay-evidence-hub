import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/editorial";

// Rendered from MODERATION_POLICY.md (last reviewed 2026-07-10).
// Keep this page and the Markdown file in sync.

export const Route = createFileRoute("/moderation-policy")({
  head: () => ({
    meta: [
      { title: "Moderation Policy · Bay Evidence" },
      {
        name: "description",
        content:
          "How Bay Evidence reviews community input submissions: principles, review checks, moderation states, what is never published, escalation, appeals, and transparency.",
      },
    ],
    links: [{ rel: "canonical", href: "/moderation-policy" }],
  }),
  component: ModerationPolicyPage,
});

const PRINCIPLES = [
  [
    "Evidence integrity",
    "The authoritative corpus must not be contaminated by unreviewed submissions.",
  ],
  [
    "Human dignity",
    "People experiencing housing instability are not data points; their experiences deserve respectful treatment.",
  ],
  [
    "Epistemic honesty",
    "Advocacy and lived experience are valuable but distinct from peer-reviewed research; our labels must reflect those distinctions.",
  ],
  ["Non-retaliation", "Rejected submissions are not publicly identified or shamed."],
] as const;

const CHECKS = [
  [
    "Spam check",
    "Automated score ≥ 70 triggers silent rejection; borderline scores (40–69) are reviewed by a human.",
  ],
  ["PII assessment", "Any submission flagged for possible PII is reviewed before any processing."],
  [
    "Doxxing assessment",
    "Any submission containing apparent location information about private individuals is reviewed for safety.",
  ],
  ["Relevance", "Is this within Bay Evidence's scope?"],
  ["Duplicate detection", "Does this duplicate an existing record?"],
  [
    "Source quality",
    "If a source is suggested, does it meet minimum standards for entering the discovery pipeline?",
  ],
] as const;

const STATES = [
  ["PENDING_REVIEW", "Received; automated checks passed; awaiting human review"],
  ["IN_REVIEW", "A moderator is actively reviewing this submission"],
  ["APPROVED_AS_LEAD", "Cleared as a source lead for the discovery pipeline"],
  ["APPROVED_AS_CONTEXT", "Cleared to appear as context on an existing record"],
  ["APPROVED_AS_LIVED_EXPERIENCE", "Cleared as lived-experience testimony"],
  ["CORROBORATED", "Independently verified and upgraded"],
  ["REJECTED_SPAM", "Rejected as spam (automated or human)"],
  ["REJECTED_IRRELEVANT", "Rejected as outside Bay Evidence's scope"],
  ["REJECTED_DUPLICATE", "Rejected as a duplicate of an existing submission or record"],
  ["REJECTED_POLICY", "Rejected for violation of the community input policy"],
  ["REDACTED", "Approved but with PII redacted from the displayed version"],
] as const;

const NEVER = [
  "Personal identifying information (name, address, phone, email) of private individuals",
  "Precise locations of shelters, safe houses, or individuals experiencing homelessness",
  "Unsubstantiated allegations against named individuals",
  "Content designed to harass, target, or expose vulnerable people",
  "Information that could reasonably be used to locate or harm someone",
  "Political advocacy content without an evidence basis (advocacy research is labeled as such and its source's institutional position is visible)",
];

const ESCALATION = [
  "A submission appears to contain a threat against a named individual",
  "A submission appears to include a precise location for a domestic violence shelter",
  "A submission appears to be an attempt to identify a specific person's current location",
];

const CONDUCT = [
  "Reviewing submissions based on their merit relative to the policy, not based on whether they agree with the submitter's perspective",
  "Not publicly identifying or shaming rejected submitters",
  "Maintaining confidentiality of contact information",
  "Escalating safety concerns promptly",
  "Documenting decisions in the moderation record for audit purposes",
  "Recusing themselves from reviewing submissions about topics where they have a personal conflict",
];

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="small-caps text-xs text-brick">{eyebrow}</div>
      <h2 className="mt-3 font-serif text-3xl">{title}</h2>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">{children}</div>
    </section>
  );
}

function ModerationPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Trust & accountability"
        title="Moderation Policy"
        lede="How community input submissions, comment moderation, and related editorial decisions are reviewed. Last reviewed 10 July 2026."
      />
      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <Section eyebrow="Principles" title="What the moderation approach is grounded in">
          <ol className="list-decimal space-y-2 pl-5">
            {PRINCIPLES.map(([name, text]) => (
              <li key={name}>
                <strong>{name}</strong> — {text}
              </li>
            ))}
          </ol>
        </Section>

        <Section eyebrow="Review" title="What moderators review">
          <p>
            All community input submissions enter a <code>PENDING_REVIEW</code> state before any
            editorial action is taken. Moderators assess:
          </p>
          <ol className="list-decimal space-y-2 pl-5">
            {CHECKS.map(([name, text]) => (
              <li key={name}>
                <strong>{name}</strong> — {text}
              </li>
            ))}
          </ol>
        </Section>

        <Section eyebrow="States" title="Moderation states">
          <div className="divide-y divide-border border-y border-border">
            {STATES.map(([state, meaning]) => (
              <div key={state} className="grid gap-2 py-3 md:grid-cols-[18rem_1fr]">
                <code className="font-mono text-xs">{state}</code>
                <span>{meaning}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Limits" title="What we will never publish">
          <p>Regardless of the submission's other qualities, Bay Evidence will not publish:</p>
          <ul className="list-disc space-y-2 pl-5">
            {NEVER.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section eyebrow="Safety" title="Escalation">
          <p>
            Submissions that present safety concerns are escalated immediately to the senior
            editorial staff. Examples:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            {ESCALATION.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>Escalated submissions are not processed further until a safety review is complete.</p>
        </Section>

        <Section eyebrow="Appeals" title="Appeals">
          <p>Submitters whose submissions were rejected may:</p>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Resubmit with additional context (for relevance rejections)</li>
            <li>Open a GitHub issue to request reconsideration (for source-quality rejections)</li>
          </ol>
          <p>
            Bay Evidence will not reinstate submissions rejected for safety, spam, doxxing, or
            harassment violations.
          </p>
        </Section>

        <Section eyebrow="Conduct" title="Reviewer conduct">
          <p>Moderators commit to:</p>
          <ul className="list-disc space-y-2 pl-5">
            {CONDUCT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section eyebrow="Transparency" title="Transparency">
          <p>Bay Evidence will maintain public transparency about the moderation system by:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Publishing this policy</li>
            <li>
              Publishing <code>COMMUNITY_INPUT_POLICY.md</code>
            </li>
            <li>
              Maintaining the moderation workflow in <code>EVIDENCE_PROMOTION_WORKFLOW.md</code>
            </li>
            <li>Making submission states visible to the submitter where feasible</li>
            <li>
              Reporting aggregate moderation statistics annually (e.g., total submissions, approval
              rates, rejection categories) without disclosing individual submissions
            </li>
          </ul>
          <p>
            See also the{" "}
            <Link to="/standards" className="text-brick hover:underline">
              editorial standards
            </Link>{" "}
            and{" "}
            <Link to="/contribute" className="text-brick hover:underline">
              how to contribute
            </Link>
            .
          </p>
        </Section>

        <Section eyebrow="Record" title="Revision history">
          <p>2026-07-10 — Initial policy created.</p>
        </Section>
      </main>
    </>
  );
}
