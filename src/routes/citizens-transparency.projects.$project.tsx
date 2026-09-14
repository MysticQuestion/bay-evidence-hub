import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";

import { CtiInternalLink as Link } from "@/components/cti-internal-link";
import { CTI_NAV, PROJECTS } from "@/lib/cti-guides";

export const Route = createFileRoute("/citizens-transparency/projects/$project")({
  component: CtiProjectPage,
});

function CtiProjectPage() {
  const { project: slug } = Route.useParams();
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project)
    return (
      <main className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="font-serif text-5xl">Project not found</h1>
        <Link
          to="/citizens-transparency/projects"
          className="mt-8 inline-flex min-h-11 items-center gap-2 text-brick"
        >
          <ArrowLeft size={16} /> Institutional register
        </Link>
      </main>
    );
  if (typeof document !== "undefined")
    document.title = `${project.title} · Citizens Transparency Institute`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-[var(--stone-ink)] text-[var(--stone-paper)]">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <Link
            to="/citizens-transparency"
            className="font-mono text-[10px] uppercase tracking-[.18em] text-[var(--stone-paper)]/75"
          >
            Citizens Transparency Institute
          </Link>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <span className="font-serif text-2xl">Institutional project file</span>
            <span className="border border-[var(--stone-paper)]/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[.14em]">
              {project.status} · Reviewed 15 Aug 2026
            </span>
          </div>
        </div>
      </header>
      <nav className="border-b border-border bg-background" aria-label="CTI section navigation">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-2">
          {CTI_NAV.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className="inline-flex min-h-11 shrink-0 items-center px-3 font-mono text-[10px] uppercase tracking-[.11em] hover:bg-muted"
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <Link
              to="/citizens-transparency/projects"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brick"
            >
              <ArrowLeft size={15} /> All CTI projects
            </Link>
            <div className="mt-8 font-mono text-xs uppercase tracking-[.16em] text-brick">
              {project.status}
            </div>
            <h1 className="mt-4 max-w-5xl font-serif text-5xl leading-tight sm:text-7xl">
              {project.title}
            </h1>
            <p className="mt-7 max-w-4xl text-xl leading-relaxed text-muted-foreground">
              {project.purpose}
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-2">
          <article className="border-t-2 border-foreground pt-5">
            <div className="small-caps text-xs text-brick">Public-interest problem</div>
            <p className="mt-4 font-serif text-2xl leading-relaxed">{project.problem}</p>
          </article>
          <article className="border-t-2 border-brick pt-5">
            <div className="small-caps text-xs text-brick">Primary users</div>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{project.users}</p>
          </article>
        </section>

        <section className="border-y border-border bg-muted/35">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-2">
            <div>
              <div className="small-caps text-xs text-brick">Current tools & deliverables</div>
              <h2 className="mt-4 font-serif text-4xl">What the project produces</h2>
              <ul className="mt-6 space-y-3">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <Check size={17} className="shrink-0 text-brick" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="small-caps text-xs text-brick">Operating workflow</div>
              <ol className="mt-4 divide-y divide-border border-y border-border">
                {project.workflow.map((item, index) => (
                  <li
                    key={item}
                    className="grid grid-cols-[2.5rem_1fr] gap-3 py-4 text-sm leading-relaxed"
                  >
                    <span className="font-mono text-xs text-brick">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {project.slug === "accountability-casebook" && <CasebookSchema />}
        {project.slug === "oakland-public-assets-contracts" && <OaklandScope />}

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-2">
          <article>
            <div className="small-caps text-xs text-brick">Data, privacy & limitations</div>
            <div className="mt-5 border-l-4 border-brick bg-muted/35 p-5">
              <div className="flex gap-3">
                <ShieldCheck className="shrink-0 text-brick" size={20} />
                <p className="text-sm leading-relaxed">
                  Builders and working templates operate in the browser. CTI does not receive the
                  information entered. Published work follows source provenance, PII minimization,
                  lawful-access, right-of-reply, correction, and anti-doxxing standards.
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {project.limitations}
              </p>
            </div>
          </article>
          <article>
            <div className="small-caps text-xs text-brick">Roadmap</div>
            <h2 className="mt-4 font-serif text-4xl">Next development stage</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{project.roadmap}</p>
          </article>
        </section>

        <section className="border-y border-border bg-[var(--stone-ink)] text-[var(--stone-paper)]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-10">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.14em] text-[var(--stone-rust-light)]">
                Use the project
              </div>
              <h2 className="mt-2 font-serif text-3xl text-[var(--stone-paper)]">
                Move from the project file to the working method.
              </h2>
            </div>
            <Link
              to={project.guide}
              className="inline-flex min-h-11 items-center gap-2 border border-[var(--stone-paper)] px-4 py-2 text-sm font-semibold hover:bg-[var(--stone-paper)] hover:text-[var(--stone-ink)]"
            >
              Open related guide <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <footer className="border-t border-border bg-muted/35">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-10 text-sm">
          <p className="text-muted-foreground">
            CTI is incubating within Bay Evidence. Project status describes development maturity,
            not legal or governmental authority.
          </p>
          <Link to="/citizens-transparency/safety" className="font-semibold text-brick">
            Safety & ethics
          </Link>
        </div>
      </footer>
    </div>
  );
}

function CasebookSchema() {
  const fields = [
    "Claim",
    "Appropriation",
    "Contract",
    "Vendor",
    "Capacity",
    "Output",
    "Outcome",
    "Audit",
    "Contradiction",
    "Unresolved question",
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="small-caps text-xs text-brick">Case-file schema</div>
        <h2 className="mt-4 font-serif text-4xl">
          A claim is tested across the full accountability chain.
        </h2>
        <div className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {fields.map((field, index) => (
            <div key={field} className="bg-background p-5">
              <div className="font-mono text-[10px] text-brick">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="mt-3 font-serif text-xl">{field}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/documents"
            className="inline-flex min-h-11 items-center border border-border px-4 py-2 text-sm font-semibold"
          >
            Bay Evidence documents
          </Link>
          <Link
            to="/follow-the-money"
            className="inline-flex min-h-11 items-center border border-border px-4 py-2 text-sm font-semibold"
          >
            Follow the money
          </Link>
        </div>
      </div>
    </section>
  );
}

function OaklandScope() {
  const areas = [
    "Procurement and competitive process",
    "Grants and subawards",
    "Real-property transfers and deeds",
    "Public-private agreements",
    "Coliseum disposition records",
    "Payments, contingencies, liabilities, and continuing obligations",
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="small-caps text-xs text-brick">Scoping register</div>
        <h2 className="mt-4 font-serif text-4xl">Research areas—not completed findings</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          The file will distinguish executed instruments, public representations, disputed
          interpretations, and missing records. Listing a topic does not allege impropriety.
        </p>
        <div className="mt-7 grid gap-px border border-border bg-border md:grid-cols-3">
          {areas.map((area) => (
            <div key={area} className="bg-background p-5 font-serif text-xl">
              {area}
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/follow-the-money"
            className="inline-flex min-h-11 items-center border border-border px-4 py-2 text-sm font-semibold"
          >
            Follow the money
          </Link>
          <Link
            to="/documents"
            className="inline-flex min-h-11 items-center border border-border px-4 py-2 text-sm font-semibold"
          >
            Document library
          </Link>
        </div>
      </div>
    </section>
  );
}
