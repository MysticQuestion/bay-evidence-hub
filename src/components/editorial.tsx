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
