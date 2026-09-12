import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { GlobalSearch } from "@/components/global-search";

const SUPPORT_URL = "https://buymeacoffee.com/ericmichael";
const EDITORIAL_EMAIL = "editor@bayevidence.com";
const FOR_THE_RECORD_HREF = "https://for-the-record-nu.vercel.app";
const SUPPORT_QR_PATH = "/bay-evidence-support-qr.svg";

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
    <>
      <div className="prime-progress" aria-hidden="true" />
      <header className={`prime-header ${tight ? "is-tight" : ""}`}>
        <div className="prime-masthead mx-auto max-w-7xl px-6">
          <Link to="/" aria-label="Bay Evidence home" className="prime-wordmark">
            <img
              src="/brand/bay-evidence-mark.webp"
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
              <Link key={item.to} to={item.to} activeProps={{ "aria-current": "page" }}>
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
        <div className="grid gap-10 xl:grid-cols-[1.1fr_.8fr_.8fr_.8fr_.9fr]">
          <div>
            <img
              src="/brand/bay-evidence-mark.webp"
              alt="Bay Evidence emblem"
              width={320}
              height={320}
              loading="lazy"
              className="prime-footer-mark"
            />
            <div className="font-serif text-3xl font-semibold">Bay Evidence</div>
            <p className="prime-footer-muted mt-3 max-w-xl leading-relaxed">
              Independent investigative research, public records, data, and accountability reporting
              on homelessness, housing instability, displacement, and the public systems responding
              to them in the San Francisco Bay Area.
            </p>
            <p className="prime-footer-muted mt-4 font-mono text-[10px] uppercase tracking-[.14em]">
              Published and edited by Eric-Michael Wilson II
            </p>
            <a className="mt-4 inline-block font-semibold" href={`mailto:${EDITORIAL_EMAIL}`}>
              {EDITORIAL_EMAIL}
            </a>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">
              Trust & standards
            </div>
            <nav className="prime-footer-muted mt-4 grid gap-2" aria-label="Publication policies">
              <Link to="/standards">Editorial standards</Link>
              <Link to="/about-contact">About, author & contact</Link>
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
              <a href="/documents/bay-evidence-governance-and-funding-packet-2026.pdf" download>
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
              <Link to="/library">Evidence library</Link>
              <Link to="/source-landscape">Source landscape</Link>
              <Link to="/documents">Primary documents</Link>
              <Link to="/follow-the-money">Follow the Money · partial ledger</Link>
              <Link to="/timeline">Chronology</Link>
              <Link to="/changes">Changes</Link>
              <Link to="/citizens-transparency">Citizens Transparency project</Link>
              <a href={FOR_THE_RECORD_HREF} target="_blank" rel="noopener noreferrer">
                For-the-Record
              </a>
            </nav>
            <p className="prime-footer-muted mt-5 leading-relaxed">
              Initial reporting geography: Alameda, San Francisco, and Contra Costa. Source depth
              varies by county and is disclosed rather than implied to be uniform.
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
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">
              Support independent research
            </div>
            <p className="prime-footer-muted mt-4 max-w-xs leading-relaxed">
              Bay Evidence remains freely available through direct reader support.
            </p>
            <figure className="mt-4 max-w-[11rem]">
              <a
                className="block rounded-sm bg-white p-3 shadow-sm ring-1 ring-white/85 transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                href={SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={SUPPORT_QR_PATH}
                  alt="QR code to support Bay Evidence with a contribution"
                  className="h-auto w-full object-contain"
                  loading="lazy"
                />
              </a>
              <figcaption className="prime-footer-muted mt-2 text-xs">
                Scan to support Bay Evidence.
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="prime-footer-muted mt-10 flex flex-wrap justify-between gap-3 border-t border-current pt-5 font-mono text-[10px] uppercase tracking-[.12em]">
          <span>© {new Date().getFullYear()} Bay Evidence</span>
          <span>No display advertising · Project support is not represented as tax-deductible</span>
        </div>
      </div>
    </footer>
  );
}
