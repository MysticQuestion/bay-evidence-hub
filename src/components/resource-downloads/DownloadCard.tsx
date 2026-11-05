import { formatBytes, type ResourceDownloadAsset } from "@/lib/resource-downloads/types";

/**
 * Ungated same-origin download. Plain anchors work with JavaScript disabled.
 * PDFs use Content-Disposition: inline on the host so "View" opens in-tab;
 * the download attribute still suggests a filename when the browser saves.
 */
export function DownloadCard({ asset }: { asset: ResourceDownloadAsset }) {
  const filename =
    asset.filename ||
    asset.path.split("/").filter(Boolean).pop() ||
    `${asset.slug}.${asset.format}`;

  const metaParts = [
    asset.format.toUpperCase(),
    formatBytes(asset.bytes),
    asset.pages ? `${asset.pages} pages` : null,
    asset.rows ? `${asset.rows} rows` : null,
  ].filter(Boolean);

  const isPdf = asset.format === "pdf";
  const isHtml = asset.format === "html";

  return (
    <article className="border border-border bg-background p-5 sm:p-6">
      <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
        {metaParts.join(" · ")}
      </div>
      <h3 className="mt-2 font-serif text-2xl leading-tight">{asset.label}</h3>
      {asset.description ? (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{asset.description}</p>
      ) : null}
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={asset.path}
          download={filename}
          className="inline-flex min-h-11 items-center border border-brick bg-brick px-4 py-2 text-sm font-semibold text-white hover:bg-transparent hover:text-brick focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick"
        >
          {isHtml ? "Open HTML" : isPdf ? "Download PDF" : `Download ${asset.format.toUpperCase()}`}
        </a>
        <a
          href={asset.path}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center border border-border px-4 py-2 text-sm font-semibold hover:border-brick focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick"
        >
          {isPdf ? "View PDF" : isHtml ? "Read in new tab" : "Open in new tab"}
        </a>
      </div>
      <p className="mt-4 break-all font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">
        {filename} · {asset.sha256.slice(0, 12)}… · {asset.path}
      </p>
    </article>
  );
}
