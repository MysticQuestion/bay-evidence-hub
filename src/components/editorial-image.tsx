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
  return (
    <figure className={className}>
      <div className="overflow-hidden border-y-2 border-[var(--stone-ink)] bg-[var(--stone-olive-soft)]">
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          className={`${RATIO_CLASSES[ratio]} w-full object-cover contrast-[1.03] saturate-[1.08] brightness-[1.02]`}
          style={{ objectPosition: image.position ?? "center" }}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          onError={(event) => {
            event.currentTarget.style.visibility = "hidden";
          }}
        />
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs leading-relaxed text-muted-foreground">
        <span className="font-serif italic text-foreground/75">{image.caption}</span>
        <span className="font-mono text-[10px] uppercase tracking-wider">{image.credit}</span>
      </figcaption>
    </figure>
  );
}
