import type { EditorialImageAsset } from "@/lib/editorial-images";

const RATIO_CLASSES = {
  wide: "aspect-[16/7]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
} as const;

export function EditorialImage({
  image,
  ratio = "landscape",
  eager = false,
  className = "",
}: {
  image: EditorialImageAsset;
  ratio?: keyof typeof RATIO_CLASSES;
  eager?: boolean;
  className?: string;
}) {
  const attribution = (
    <span className="font-mono text-[10px] uppercase tracking-wider">
      {image.credit} · {image.license}
    </span>
  );

  return (
    <figure className={className}>
      <div className="overflow-hidden border-y-2 border-[var(--stone-ink)] bg-[var(--stone-olive-soft)]">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={
            image.sizes ??
            "(min-width: 1280px) 1152px, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 3rem)"
          }
          className={`${RATIO_CLASSES[ratio]} w-full object-cover contrast-[1.03] saturate-[0.96]`}
          style={{ objectPosition: image.position ?? "center" }}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
        />
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs leading-relaxed text-muted-foreground">
        <span className="font-serif italic text-foreground/75">{image.caption}</span>
        {image.sourceUrl ? (
          <a
            href={image.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-wider underline decoration-transparent underline-offset-4 hover:decoration-current"
          >
            {image.credit} · {image.license}
          </a>
        ) : (
          attribution
        )}
      </figcaption>
    </figure>
  );
}
