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
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 text-white md:flex-row md:items-end md:justify-between md:gap-8 md:p-7">
          <span className="max-w-2xl font-serif text-base italic leading-snug text-white/95 md:text-lg">{image.caption}</span>
          {image.sourceUrl ? (
            <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className="relative z-10 shrink-0 font-mono text-[9px] uppercase tracking-[.14em] text-white/75 hover:text-white">
              {credit}
            </a>
          ) : (
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[.14em] text-white/75">{credit}</span>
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
          sizes={image.sizes ?? "(min-width: 1280px) 1152px, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 3rem)"}
          className={`${RATIO_CLASSES[ratio]} w-full object-cover`}
          style={{ objectPosition: image.position ?? "center" }}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
        />
      </div>
      <figcaption className="grid gap-1 border-b border-border py-3 text-xs leading-relaxed text-muted-foreground md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline md:gap-8">
        <span className="font-serif italic text-foreground/75">{image.caption}</span>
        <span className="font-mono text-[9px] uppercase tracking-[.14em]">{credit}</span>
      </figcaption>
    </figure>
  );
}
