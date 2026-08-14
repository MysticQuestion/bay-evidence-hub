import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import {
  HOME_RESEARCH_AND_REPORTING,
  type HomeFeedItem,
} from "@/lib/home-feed";

function FeedImage({ item }: { item: HomeFeedItem }) {
  const fallback = EDITORIAL_IMAGES[item.fallbackImage];
  const [failed, setFailed] = useState(false);
  const src = !failed && item.imageUrl ? item.imageUrl : fallback.src;
  const alt = !failed && item.imageAlt ? item.imageAlt : fallback.alt;
  const credit = !failed && item.imageCredit ? item.imageCredit : fallback.credit;

  return (
    <figure>
      <div className="aspect-[16/10] overflow-hidden border-y-2 border-[var(--stone-ink)] bg-[var(--stone-olive-soft)]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover contrast-[1.02] saturate-[.92]"
          onError={() => setFailed(true)}
        />
      </div>
      <figcaption className="mt-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
        {credit}
      </figcaption>
    </figure>
  );
}

function FeedLink({ item }: { item: HomeFeedItem }) {
  const className =
    "mt-auto inline-flex min-h-11 items-center pt-5 text-sm font-semibold text-[var(--stone-olive-dark)] underline decoration-transparent underline-offset-4 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-brick)]";

  if (item.url.startsWith("/")) {
    return (
      <Link to={item.url} className={className}>
        Read report →
      </Link>
    );
  }

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      Open source ↗
    </a>
  );
}

export function HomeResearchCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(1);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * Math.max(280, track.clientWidth * 0.82),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const updatePosition = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (!cards.length) return;
    const left = track.scrollLeft;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const delta = Math.abs(card.offsetLeft - left);
      if (delta < distance) {
        distance = delta;
        closest = index;
      }
    });
    setPosition(closest + 1);
  };

  return (
    <section
      aria-labelledby="new-research-reporting"
      className="border-y border-border bg-[var(--stone-paper-light)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="stone-section-kicker">Evidence desk selection</div>
            <h2
              id="new-research-reporting"
              className="mt-3 font-serif text-4xl md:text-5xl"
            >
              New research &amp; reporting
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Material additions selected from current research and the human-reviewed
              IFTTT intake. Repeated alerts and wrong-geography matches are excluded.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              aria-live="polite"
              className="mr-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              {position} / {HOME_RESEARCH_AND_REPORTING.length}
            </span>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous research and reporting"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--stone-ink)] bg-background hover:bg-[var(--stone-olive-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-brick)]"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next research and reporting"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--stone-ink)] bg-background hover:bg-[var(--stone-olive-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-brick)]"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={updatePosition}
          tabIndex={0}
          aria-label="New research and reporting carousel"
          className="-mx-2 mt-8 flex snap-x snap-mandatory gap-0 overflow-x-auto overscroll-x-contain px-2 pb-4 [scrollbar-width:thin]"
        >
          {HOME_RESEARCH_AND_REPORTING.map((item) => (
            <article
              key={item.id}
              className="flex min-w-0 shrink-0 basis-[88%] snap-start flex-col border-r border-border px-3 sm:basis-[48%] lg:basis-1/3"
            >
              <FeedImage item={item} />
              <div className="mt-4 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <span>{item.kind}</span>
                <time dateTime={item.publishedAt}>{item.publishedAt}</time>
              </div>
              <h3 className="mt-3 font-serif text-2xl leading-tight">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
              <div className="mt-3 text-xs text-muted-foreground">
                {item.publisher} · {item.geography}
              </div>
              <FeedLink item={item} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
