import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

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
  { to: "/reports", label: "Reports" },
  { to: "/changes", label: "Updates" },
] as const;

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
      const available =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = available > 0 ? (window.scrollY / available) * 100 : 0;
      document.documentElement.style.setProperty(
        "--reading-progress",
        `${progress}%`,
      );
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
    <>
      <div className="prime-progress" aria-hidden="true" />
      <header className={`prime-header ${tight ? "is-tight" : ""}`}>
        <div className="prime-masthead mx-auto max-w-7xl px-6">
          <Link
            to="/"
            aria-label="Bay Evidence home"
            className="prime-wordmark"
          >
            <strong>
              <i aria-hidden="true" />
              Bay Evidence
            </strong>
            <small>
              Nine counties · Housing · Displacement · Public systems
            </small>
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
              <Link
                key={item.to}
                to={item.to}
                activeProps={{ "aria-current": "page" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="prime-footer">
      <div className="mx-auto max-w-7xl px-6 py-12 text-sm">
        <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div>
            <div className="font-serif text-3xl font-semibold">
              Bay Evidence
            </div>
            <p className="prime-footer-muted mt-3 max-w-xl leading-relaxed">
              Independent research and public information about housing,
              homelessness, displacement, and public systems across the
              nine-county Bay Area.
            </p>
            <p className="prime-footer-muted mt-4 font-mono text-[10px] uppercase tracking-[.14em]">
              Eric-Michael Wilson II · Citizens Transparency Institute
            </p>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">
              Publication
            </div>
            <nav
              className="prime-footer-muted mt-4 grid gap-2"
              aria-label="Publication policies"
            >
              <Link to="/about-contact">About & contact</Link>
              <Link to="/methodology">Methodology</Link>
              <Link to="/corrections">Corrections</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/contribute">Contribute information</Link>
            </nav>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">
              Coverage
            </div>
            <p className="prime-footer-muted mt-4 leading-relaxed">
              Alameda · Contra Costa · Marin · Napa · San Francisco · San Mateo
              · Santa Clara · Solano · Sonoma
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
        </div>
      </div>
    </footer>
  );
}
