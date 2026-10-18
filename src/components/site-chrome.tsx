import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Home, Newspaper, Library, BookOpen, LifeBuoy } from "lucide-react";

import { GlobalSearch } from "@/components/global-search";

const SUPPORT_URL = "mailto:editor@bayevidence.com";
const EDITORIAL_EMAIL = "editor@bayevidence.com";

const THEME_COLORS = {
  dark: "#111c28",
  light: "#f4efe6",
} as const;

function applyTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
}

const MOBILE_NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/news", label: "News", icon: Newspaper },
  { to: "/library", label: "Evidence", icon: Library },
  { to: "/reports", label: "Reports", icon: BookOpen },
  { to: "/get-help", label: "Get help", icon: LifeBuoy },
] as const;

const NAV = [
  { to: "/changes", label: "Latest" },
  { to: "/reports", label: "Investigations" },
  { to: "/library", label: "Evidence" },
  { to: "/data", label: "Data" },
  { to: "/documents", label: "Documents" },
  { to: "/counties", label: "Places" },
  { to: "/get-help", label: "Get Help" },
] as const;

export function SiteHeader() {
  const [tight, setTight] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("bay-evidence-theme");
    const initial = saved === "light" ? "light" : "dark";
    setTheme(initial);
    applyTheme(initial);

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
    applyTheme(next);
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
            <img
              src="/brand/bay-evidence-mark-transparent.svg"
              alt=""
              width={320}
              height={320}
              fetchPriority="high"
            />
            <strong>
              <i aria-hidden="true" />
              Bay Evidence
            </strong>
            <small>Investigative research · Bay Area public systems</small>
          </Link>
          <div className="prime-actions">
            <GlobalSearch />
            <Link
              className="prime-utility"
              to="/tips"
              aria-label="Send information to Bay Evidence"
            >
              <span className="prime-utility-label">Send a tip</span>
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
      <nav className="mobile-app-nav" aria-label="Mobile primary">
        {MOBILE_NAV.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            activeProps={{ "aria-current": "page" }}
          >
            <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="prime-footer">
      <div className="mx-auto max-w-7xl px-6 py-12 text-sm">
        <div className="grid gap-10 md:grid-cols-[1.1fr_.8fr_.8fr_.8fr]">
          <div>
            <img
              src="/brand/bay-evidence-mark-transparent.svg"
              alt="Bay Evidence emblem"
              width={320}
              height={320}
              loading="lazy"
              className="prime-footer-mark"
            />
            <div className="font-serif text-3xl font-semibold">
              Bay Evidence
            </div>
            <p className="prime-footer-muted mt-3 max-w-xl leading-relaxed">
              Independent investigative research, public records, data, and
              accountability reporting on homelessness, housing instability,
              displacement, and the public systems responding to them in the San
              Francisco Bay Area.
            </p>
            <p className="prime-footer-muted mt-4 font-mono text-[10px] uppercase tracking-[.14em]">
              Published by Pure Street™
            </p>
            <a
              className="mt-4 inline-block font-semibold"
              href={`mailto:${EDITORIAL_EMAIL}`}
            >
              {EDITORIAL_EMAIL}
            </a>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">
              Trust & standards
            </div>
            <nav
              className="prime-footer-muted mt-4 grid gap-2"
              aria-label="Publication policies"
            >
              <Link to="/standards">Editorial standards</Link>
              <Link to="/about-contact">About and contact</Link>
              <Link to="/methodology">Methodology</Link>
              <Link to="/corrections">Corrections & advisories</Link>
              <Link to="/tips">Send a tip</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
            </nav>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">
              Governance & funding
            </div>
            <nav
              className="prime-footer-muted mt-4 grid gap-2"
              aria-label="Governance and funding links"
            >
              <Link to="/funding-readiness">Funding readiness</Link>
              <a
                href="/documents/bay-evidence-governance-and-funding-packet-2026.pdf"
                download
              >
                Download policy packet (PDF)
              </a>
              <a
                href="https://github.com/MysticQuestion/bay-evidence-hub/tree/main/docs/funding"
                target="_blank"
                rel="noopener noreferrer"
              >
                Public policy files ↗
              </a>
            </nav>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">
              Evidence infrastructure
            </div>
            <nav
              className="prime-footer-muted mt-4 grid gap-2"
              aria-label="Evidence infrastructure links"
            >
              <Link to="/week-in-evidence">Monthly Evidence Digest</Link>
              <Link to="/people">Journalist Directory</Link>
              <Link to="/library">Evidence library</Link>
              <Link to="/source-landscape">Public source map</Link>
              <Link to="/documents">Primary documents</Link>
              <Link to="/follow-the-money">
                Follow the Money · partial ledger
              </Link>
              <Link to="/timeline">Chronology</Link>
              <Link to="/changes">Changes</Link>
              <Link to="/citizens-transparency">
                Citizens Transparency project
              </Link>
            </nav>
            <p className="prime-footer-muted mt-5 leading-relaxed">
              Initial reporting geography: Alameda, San Francisco, and Contra
              Costa. Source depth varies by county and is disclosed rather than
              implied to be uniform.
            </p>
            <a className="mt-4 inline-block" href={SUPPORT_URL}>
              Project support ↗
            </a>
          </div>
        </div>
        <div className="prime-footer-muted mt-10 flex flex-wrap justify-between gap-3 border-t border-current pt-5 font-mono text-[10px] uppercase tracking-[.12em]">
          <span>© {new Date().getFullYear()} Bay Evidence</span>
          <span>
            No display advertising · Project support is not represented as
            tax-deductible
          </span>
        </div>
      </div>
    </footer>
  );
}
