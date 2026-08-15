<<<<<<< HEAD
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
=======
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
>>>>>>> origin/main

import { GlobalSearch } from "@/components/global-search";

const SUPPORT_URL = "https://buymeacoffee.com/ericmichael";

const NAV = [
  { to: "/questions", label: "Questions" },
  { to: "/library", label: "Evidence" },
  { to: "/data", label: "Data" },
  { to: "/data/comparisons", label: "Compare" },
  { to: "/counties", label: "Places" },
  { to: "/follow-the-money", label: "Money" },
  { to: "/documents", label: "Documents" },
  { to: "/timeline", label: "Chronology" },
<<<<<<< HEAD
] as const;

const RESEARCH_NAV = [
  { to: "/corpus", label: "Research Corpus" },
  { to: "/collections", label: "Collections" },
  { to: "/research-domains", label: "Research Universe" },
  { to: "/dashboards", label: "Dashboards" },
  { to: "/changes", label: "What Changed?" },
  { to: "/evidence-brief", label: "Evidence Brief" },
  { to: "/systems-review", label: "Systems Review" },
  { to: "/week-in-evidence", label: "Week in Evidence" },
  { to: "/resources", label: "Resources" },
  { to: "/data-quality", label: "Data Quality" },
  { to: "/methodology", label: "Methodology" },
  { to: "/corrections", label: "Corrections" },
  { to: "/unknowns", label: "Unknowns" },
  { to: "/claims-evidence", label: "Claims vs Evidence" },
  { to: "/latest-intake", label: "Latest Intake" },
  { to: "/organizations", label: "Organizations" },
  { to: "/people", label: "People" },
  { to: "/providers", label: "Providers" },
  { to: "/properties", label: "Properties" },
  { to: "/graph", label: "Evidence Graph" },
  { to: "/publishers", label: "Institutions" },
  { to: "/journalism", label: "Journalism" },
  { to: "/watch-listen", label: "Watch & Listen" },
] as const;

const PARTNER_SITES = [
  {
    href: "https://oaklandstreets.live",
    name: "oaklandstreets.live",
    role: "Operational civic-intelligence platform for Oakland streets (STREETS ESN, Pure Street).",
  },
  {
    href: "https://www.oaklandca.gov/services/oak-311",
    name: "OAK 311",
    role: "City of Oakland service-request system.",
  },
=======
  { to: "/reports", label: "Reports" },
  { to: "/citizens-transparency", label: "CTI" },
  { to: "/changes", label: "Updates" },
>>>>>>> origin/main
] as const;

function SearchShortcut() {
  const navigate = useNavigate();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement || target?.isContentEditable;
      const commandK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey;

      if (typing || (!commandK && !slash)) return;
      event.preventDefault();
      void navigate({ to: "/search" });
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate]);

  return (
    <Link to="/search" className="inline-flex items-center gap-2 hover:text-foreground">
      Search <kbd className="border border-border px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">/</kbd>
    </Link>
  );
}

export function SiteHeader() {
  const [tight, setTight] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = window.localStorage.getItem("bay-evidence-theme");
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;

    const updateScroll = () => {
      setTight(window.scrollY > 40);
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const progress = available > 0 ? (window.scrollY / available) * 100 : 0;
      document.documentElement.style.setProperty("--reading-progress", `${progress}%`);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("bay-evidence-theme", next);
  };

  return (
<<<<<<< HEAD
    <header>
      <div className="stone-topline">
        <div className="stone-topline-inner mx-auto max-w-7xl px-6">
          <div className="font-mono text-[10px] uppercase tracking-wider">Vol. I · 2016–Present</div>
          <div className="stone-topline-center">Independent Bay Area evidence observatory</div>
          <nav aria-label="Public utility" className="flex items-center justify-end gap-4 text-xs">
            <SearchShortcut />
            <Link to="/community-input" className="hidden hover:text-foreground sm:inline">Contribute</Link>
            <Link to="/get-help" className="border border-[var(--stone-olive-dark)] px-2.5 py-1 font-semibold text-[var(--stone-olive-dark)] hover:bg-[var(--stone-olive-dark)] hover:text-[var(--stone-paper-light)]">Get Help</Link>
          </nav>
        </div>
      </div>

      <div className="stone-masthead">
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/" className="block">
            <div className="stone-masthead-title">BAY EVIDENCE</div>
            <div className="stone-masthead-subtitle">Housing · Displacement · Public Systems · Evidence</div>
          </Link>
        </div>
      </div>

      <div className="stone-primary-nav">
        <div className="mx-auto max-w-7xl px-6">
          <nav aria-label="Primary" className="flex items-center justify-center gap-x-6 gap-y-2 overflow-x-auto py-3 text-xs font-semibold uppercase tracking-[0.08em] [scrollbar-width:none]">
            {PRIMARY_NAV.map((navItem) => (
              <Link
                key={navItem.to}
                to={navItem.to}
                className="whitespace-nowrap hover:text-[var(--stone-olive-dark)]"
                activeProps={{ className: "text-[var(--stone-olive-dark)] underline decoration-2 underline-offset-4" }}
              >
                {navItem.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="stone-research-band">
        <div className="mx-auto max-w-7xl px-6 py-2">
          <nav aria-label="Research index" className="flex gap-x-4 overflow-x-auto whitespace-nowrap pb-1 text-[11px] [scrollbar-width:thin]">
            <span className="sticky left-0 z-10 bg-[var(--stone-olive-soft)] pr-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--stone-olive-dark)]">Research Index</span>
            {RESEARCH_NAV.map((navItem) => (
              <Link
                key={navItem.to}
                to={navItem.to}
                className="text-muted-foreground hover:text-foreground"
                activeProps={{ className: "font-semibold text-foreground" }}
              >
                {navItem.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
=======
    <>
      <div className="prime-progress" aria-hidden="true" />
      <header className={`prime-header ${tight ? "is-tight" : ""}`}>
        <div className="prime-masthead mx-auto max-w-7xl px-6">
          <Link to="/" aria-label="Bay Evidence home" className="prime-wordmark">
            <strong>
              <i aria-hidden="true" />
              Bay Evidence
            </strong>
            <small>Nine counties · Housing · Displacement · Public systems</small>
          </Link>
          <div className="prime-actions">
            <GlobalSearch />
            <Link to="/get-help" className="prime-utility">
              <span className="prime-utility-label">Get help</span>
            </Link>
            <button
              type="button"
              className="prime-theme"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "dark"}
              onClick={toggleTheme}
            >
              {theme === "dark" ? "◑" : "◐"}
            </button>
          </div>
        </div>
        <nav className="prime-nav" aria-label="Primary">
          <div className="prime-nav-scroll mx-auto max-w-7xl px-6">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} activeProps={{ "aria-current": "page" }}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
>>>>>>> origin/main
  );
}

export function SiteFooter() {
  return (
<<<<<<< HEAD
    <footer className="mt-24 border-t-4 border-[var(--stone-ink)] bg-[var(--stone-olive-dark)] text-[var(--stone-paper-light)]">
      <div className="mx-auto max-w-7xl px-6 py-12 text-sm text-[rgb(250_247_239_/_0.74)]">
        <div className="border-b border-[rgb(250_247_239_/_0.28)] pb-7 text-center">
          <div className="font-serif text-4xl font-semibold tracking-[-0.05em] text-[var(--stone-paper-light)]">BAY EVIDENCE</div>
          <p className="mt-2 font-serif italic">The Bay Area observatory for housing, displacement, public systems, and evidence.</p>
        </div>

        <div className="grid gap-10 py-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">The Publication</div>
            <p className="max-w-sm leading-relaxed">
              A research library, data observatory, document archive, chronology, accountability desk, and continuously updated public-interest intelligence system across the nine-county Bay Area.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wide">Citizens Transparency Institute</p>
          </div>

          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">Public Access</div>
            <ul className="space-y-3">
              <li><Link to="/search" className="font-semibold text-[var(--stone-paper-light)] hover:underline">Search Bay Evidence →</Link></li>
              <li><Link to="/get-help" className="font-semibold text-[var(--stone-paper-light)] hover:underline">Get Help →</Link></li>
              <li><Link to="/community-input" className="font-semibold text-[var(--stone-paper-light)] hover:underline">Contribute Context →</Link></li>
            </ul>
=======
    <footer className="prime-footer">
      <div className="mx-auto max-w-7xl px-6 py-12 text-sm">
        <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div>
            <div className="font-serif text-3xl font-semibold">Bay Evidence</div>
            <p className="prime-footer-muted mt-3 max-w-xl leading-relaxed">
              Independent research and public information about housing, homelessness, displacement,
              and public systems across the nine-county Bay Area.
            </p>
            <p className="prime-footer-muted mt-4 font-mono text-[10px] uppercase tracking-[.14em]">
              Eric-Michael Wilson II · Citizens Transparency Institute
            </p>
>>>>>>> origin/main
          </div>

          <div>
<<<<<<< HEAD
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">Evidence Desk</div>
            <ul className="space-y-2">
              <li><Link to="/methodology" className="hover:text-[var(--stone-paper-light)]">Methodology</Link></li>
              <li><Link to="/corrections" className="hover:text-[var(--stone-paper-light)]">Corrections</Link></li>
              <li><Link to="/data-quality" className="hover:text-[var(--stone-paper-light)]">Data Quality</Link></li>
              <li><Link to="/unknowns" className="hover:text-[var(--stone-paper-light)]">Unknowns Registry</Link></li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">Related Systems</div>
            <ul className="space-y-3">
              {PARTNER_SITES.map((partner) => (
                <li key={partner.href}>
                  <a href={partner.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--stone-paper-light)] hover:underline">{partner.name} ↗</a>
                  <div className="mt-1 text-xs">{partner.role}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgb(250_247_239_/_0.22)] pt-5 font-mono text-[10px] uppercase tracking-wide text-[rgb(250_247_239_/_0.52)]">
          <span>© {new Date().getFullYear()} Bay Evidence</span>
          <span>Evidence is not decoration. Evidence is the product.</span>
=======
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">Publication</div>
            <nav className="prime-footer-muted mt-4 grid gap-2" aria-label="Publication policies">
              <Link to="/citizens-transparency">Citizens Transparency Institute</Link>
              <Link to="/about-contact">About & contact</Link>
              <Link to="/methodology">Methodology</Link>
              <Link to="/corrections">Corrections</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/contribute">Contribute information</Link>
            </nav>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">Coverage</div>
            <p className="prime-footer-muted mt-4 leading-relaxed">
              Alameda · Contra Costa · Marin · Napa · San Francisco · San Mateo · Santa Clara ·
              Solano · Sonoma
            </p>
            <a
              className="mt-4 inline-block"
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Project support ↗
            </a>
          </div>
        </div>
        <div className="prime-footer-muted mt-10 flex flex-wrap justify-between gap-3 border-t border-current pt-5 font-mono text-[10px] uppercase tracking-[.12em]">
          <span>© {new Date().getFullYear()} Bay Evidence</span>
          <span>Project support is not represented as tax-deductible</span>
>>>>>>> origin/main
        </div>
      </div>
    </footer>
  );
}
