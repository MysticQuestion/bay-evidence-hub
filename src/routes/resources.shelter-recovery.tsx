import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "@/components/editorial";
import { DownloadCard } from "@/components/resource-downloads/DownloadCard";
import {
  companionDownloadAssets,
  getResourceDownloadManifest,
  primaryDownloadAssets,
} from "@/lib/resource-downloads/manifest";

const manifest = getResourceDownloadManifest();

export const Route = createFileRoute("/resources/shelter-recovery")({
  head: () => ({
    meta: [
      {
        title: "Shelter & recovery guides · Bay Evidence",
      },
      {
        name: "description",
        content:
          "Free downloads for Alameda, San Francisco, and Contra Costa: shelter guide, emergency card, directory CSV, and educational recovery manual. No email required. Verify before you travel.",
      },
    ],
  }),
  component: ShelterRecoveryDownloadsPage,
});

function ShelterRecoveryDownloadsPage() {
  const primary = primaryDownloadAssets(manifest);
  const companions = companionDownloadAssets(manifest);

  return (
    <>
      <PageHeader
        eyebrow="Free guides · no email required"
        title={manifest.title}
        lede={manifest.summary}
      />
      <main className="mx-auto max-w-5xl space-y-10 px-6 py-10">
        <section className="border border-border bg-background p-5 sm:p-6">
          <h2 className="font-serif text-2xl">What this covers</h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/85">
            Counties in this pack: <strong>{manifest.scope.counties.join(", ")}</strong>.{" "}
            {manifest.scope.notCovered}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{manifest.disclaimer}</p>
          {manifest.verificationNote ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {manifest.verificationNote}
            </p>
          ) : null}
          <p className="mt-4 text-sm">
            Need phones and access points in the browser?{" "}
            <Link to="/get-help" className="underline underline-offset-4">
              Open the Get help directory
            </Link>
            .
          </p>
        </section>

        <section aria-labelledby="primary-downloads-heading" className="space-y-4">
          <h2 id="primary-downloads-heading" className="font-serif text-3xl">
            Download the guides
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            These links are ordinary same-origin files. They work without creating an account, joining
            a mailing list, or enabling JavaScript. Prefer “View PDF” if you want the browser’s PDF
            viewer; use Download to save a copy.
          </p>
          <div className="grid gap-4">
            {primary.map((asset) => (
              <DownloadCard key={asset.id} asset={asset} />
            ))}
          </div>
        </section>

        <section aria-labelledby="companion-downloads-heading" className="space-y-4">
          <h2 id="companion-downloads-heading" className="font-serif text-3xl">
            Read online and editable copies
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            HTML opens in your browser. Markdown is for editing or reuse. In-page citation jumps in
            some HTML companions may be incomplete; the PDF editions remain the primary print
            versions.
          </p>
          <div className="grid gap-4">
            {companions.map((asset) => (
              <DownloadCard key={asset.id} asset={asset} />
            ))}
          </div>
        </section>

        <section className="border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground">
          <p>
            Edition {manifest.edition ?? manifest.version} · published {manifest.publishedAt} ·{" "}
            {manifest.version}. Bay Evidence is not a shelter provider and does not offer medical
            care. Recovery material is educational only.
          </p>
        </section>
      </main>
    </>
  );
}
