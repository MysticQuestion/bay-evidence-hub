import { createFileRoute } from "@tanstack/react-router";
import policy from "../../MODERATION_POLICY.md?raw";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/moderation-policy")({
  head: () => ({ meta: [{ title: "Moderation Policy · Bay Evidence" }] }),
  component: ModerationPolicy,
});

function ModerationPolicy() {
  return (
    <>
      <PageHeader
        eyebrow="Publication policy"
        title="Moderation Policy"
        lede="Evidence integrity, human dignity, safety, review states, and appeal standards for community submissions."
      />
      <article className="mx-auto max-w-4xl px-6 py-10">
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{policy}</pre>
      </article>
    </>
  );
}
