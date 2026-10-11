import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <header className="stone-page-header">
      <div className="stone-page-header-inner mx-auto max-w-7xl px-6">
        <div>
          {eyebrow && <div className="stone-section-kicker mb-4">{eyebrow}</div>}
          <h1>{title}</h1>
        </div>
        <div>
          {lede && <p className="page-lede">{lede}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </header>
  );
}

export function MethodCallout({
  title = "Method note",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-8 border-y border-border bg-[var(--stone-olive-soft)] px-5 py-5 text-sm text-foreground/90">
      <div className="stone-category-label mb-2">{title}</div>
      <div className="font-serif text-base leading-relaxed">{children}</div>
    </aside>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-t-2 border-[var(--stone-ink)] pt-4">
      <div>
        {eyebrow && <div className="stone-category-label mb-2">{eyebrow}</div>}
        <h2 className="font-serif text-3xl leading-tight text-foreground md:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function Byline({ authors, role }: { authors: string[]; role?: string }) {
  return (
    <div className="stone-dateline">
      <span className="stone-category-label">By</span>{" "}
      <span className="text-foreground">{authors.join(", ")}</span>
      {role && <span className="text-muted-foreground"> · {role}</span>}
    </div>
  );
}

export function Dateline({ place, date }: { place?: string; date: string }) {
  return (
    <div className="stone-dateline">
      {place && <span className="uppercase tracking-wider text-foreground">{place}</span>}
      {place && <span aria-hidden="true"> — </span>}
      <time dateTime={date}>{date}</time>
    </div>
  );
}

export function PullQuote({ children, cite }: { children: ReactNode; cite?: string }) {
  return (
    <blockquote className="my-10 border-y-2 border-[var(--stone-ink)] py-6 font-serif text-2xl leading-snug text-foreground md:text-3xl">
      {children}
      {cite && (
        <footer className="mt-3 font-sans text-xs not-italic text-muted-foreground">
          — {cite}
        </footer>
      )}
    </blockquote>
  );
}

export function DataCallout({
  label,
  value,
  sub,
  children,
}: {
  label: string;
  value: string;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <aside className="border-t-2 border-[var(--stone-ink)] bg-transparent py-4">
      <div className="stone-category-label">{label}</div>
      <div className="stone-number mt-3">{value}</div>
      {sub && <div className="mt-2 text-xs text-muted-foreground">{sub}</div>}
      {children && <div className="mt-3">{children}</div>}
    </aside>
  );
}

export function Figure({
  caption,
  credit,
  children,
}: {
  caption?: string;
  credit?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-8">
      <div className="border-y-2 border-[var(--stone-ink)] py-4">{children}</div>
      {(caption || credit) && (
        <figcaption className="mt-2 text-xs text-muted-foreground">
          {caption && <span className="text-foreground/80">{caption}</span>}
          {caption && credit && <span aria-hidden="true"> · </span>}
          {credit && <span className="font-mono">{credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}

export function WhatChanged({
  before,
  change,
  now,
  unknown,
}: {
  before: string;
  change: string;
  now: string;
  unknown: string;
}) {
  const cells = [
    ["Before", before],
    ["Change", change],
    ["Now", now],
    ["Not yet known", unknown],
  ] as const;
  return (
    <div className="what-changed" aria-label="What changed">
      {cells.map(([label, text]) => (
        <div key={label} className={label === "Not yet known" ? "is-unknown" : undefined}>
          <div className="what-changed__label">{label}</div>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export function DataFigure({
  title,
  geography,
  period,
  unit,
  verified,
  source,
  caveat,
  children,
}: {
  title: string;
  geography: string;
  period: string;
  unit: string;
  verified: string;
  source: string;
  caveat?: string;
  children: ReactNode;
}) {
  return (
    <figure className="evidence-figure">
      <div className="evidence-figure-head">
        <div>
          <h2>{title}</h2>
          <p>
            {geography} · {period} · {unit}
          </p>
        </div>
        <span>Verified through {verified}</span>
      </div>
      <div className="evidence-figure-body">{children}</div>
      <figcaption className="evidence-figure-foot">
        <div>Source: {source}</div>
        {caveat ? <div>{caveat}</div> : null}
      </figcaption>
    </figure>
  );
}

export function UnknownState({ children }: { children: ReactNode }) {
  return <span className="unknown-state">Not reported · {children}</span>;
}
