import type { EditorialImageAsset } from "@/lib/editorial-images";

const RATIO_CLASSES = {
  cinematic: "aspect-[21/9]",
  wide: "aspect-[16/9]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
} as const;

export function EditorialImage({
  image,
  ratio = "landscape",
  eager = false,
  className = "",
  treatment = "editorial",
}: {
  image: EditorialImageAsset;
  ratio?: keyof typeof RATIO_CLASSES;
  eager?: boolean;
  className?: string;
  treatment?: "editorial" | "immersive";
}) {
  const credit = `${image.credit} · ${image.license}`;
  const creditClassName = "font-mono text-[9px] uppercase tracking-[.14em]";

  if (treatment === "immersive") {
    return (
      <figure className={`group relative overflow-hidden bg-black ${className}`}>
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={image.sizes ?? "(min-width: 1280px) 1280px, 100vw"}
          className={`${RATIO_CLASSES[ratio]} w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]`}
          style={{ objectPosition: image.position ?? "center" }}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
        />
        <figcaption className="absolute bottom-0 right-0 bg-black/65 px-3 py-2 text-white backdrop-blur-sm">
          {image.sourceUrl ? (
            <a
              href={image.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${creditClassName} text-white/80 hover:text-white`}
            >
              {credit}
            </a>
          ) : (
            <span className={`${creditClassName} text-white/80`}>{credit}</span>
          )}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className={className}>
      <div className="overflow-hidden bg-[var(--stone-olive-soft)]">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={
            image.sizes ??
            "(min-width: 1280px) 1152px, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 3rem)"
          }
          className={`${RATIO_CLASSES[ratio]} w-full object-cover`}
          style={{ objectPosition: image.position ?? "center" }}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
        />
      </div>
      <figcaption className="mt-2 grid gap-1 border-b border-border py-2 text-sm text-muted-foreground">
        <span className="text-foreground/80">{image.caption}</span>
        {image.sourceUrl ? (
          <a
            href={image.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${creditClassName} hover:text-foreground`}
          >
            Photograph by {credit}
          </a>
        ) : (
          <span className={creditClassName}>Photograph by {credit}</span>
        )}
      </figcaption>
    </figure>
  );
}
