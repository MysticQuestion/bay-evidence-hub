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
    <header className="rule-bottom bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        {eyebrow && <div className="small-caps mb-3 text-xs text-brick">{eyebrow}</div>}
        <h1 className="max-w-4xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
          {title}
        </h1>
        {lede && (
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {lede}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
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
    <aside className="my-8 border-l-4 border-brick bg-brick-soft/40 p-4 text-sm text-foreground/90">
      <div className="small-caps mb-1 text-xs text-brick">{title}</div>
      <div className="leading-relaxed">{children}</div>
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
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="small-caps mb-1 text-xs text-brick">{eyebrow}</div>}
        <h2 className="font-serif text-2xl leading-tight text-foreground md:text-3xl">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

export function Byline({
  authors,
  role,
}: {
  authors: string[];
  role?: string;
}) {
  return (
    <div className="provenance-line">
      <span className="small-caps text-brick">By</span>{" "}
      <span className="text-foreground">{authors.join(", ")}</span>
      {role && <span className="text-muted-foreground"> · {role}</span>}
    </div>
  );
}

export function Dateline({
  place,
  date,
}: {
  place?: string;
  date: string;
}) {
  return (
    <div className="provenance-line">
      {place && <span className="uppercase tracking-wider text-foreground">{place}</span>}
      {place && <span aria-hidden="true"> — </span>}
      <time dateTime={date}>{date}</time>
    </div>
  );
}

export function PullQuote({
  children,
  cite,
}: {
  children: React.ReactNode;
  cite?: string;
}) {
  return (
    <blockquote className="my-8 border-l-4 border-brick pl-5 font-serif text-xl leading-snug text-foreground">
      {children}
      {cite && (
        <footer className="mt-2 provenance-line not-italic">— {cite}</footer>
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
  children?: React.ReactNode;
}) {
  return (
    <aside className="catalog-card">
      <div className="eyebrow">{label}</div>
      <div className="mt-2 metric-figure text-3xl text-foreground">{value}</div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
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
  children: React.ReactNode;
}) {
  return (
    <figure className="my-8">
      <div className="rule-top rule-bottom py-4">{children}</div>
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
