import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Home,
  Newspaper,
  Library,
  BookOpen,
  LifeBuoy,
  MessageSquare,
  FileDown,
} from "lucide-react";

import { GlobalSearch } from "@/components/global-search";
import { LATEST_NEWSLETTER, newsletterDownloadName } from "@/lib/monthly-newsletters";

const SUPPORT_URL =
  "mailto:editor@bayevidence.com?subject=Bay%20Evidence%20Grant%20or%20Project%20Support";
const EDITORIAL_EMAIL = "editor@bayevidence.com";

const THEME_COLORS = {
  dark: "#111c28",
  light: "#f7f9fc",
} as const;

function applyTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
}

const MOBILE_NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/newsroom", label: "Newsroom", icon: Newspaper },
  { to: "/reports", label: "Reports", icon: BookOpen },
  { to: "/library", label: "Library", icon: Library },
  { to: "/get-help", label: "Get help", icon: LifeBuoy },
] as const;

const NAV = [
  { to: "/newsroom", label: "Newsroom" },
  { to: "/reports", label: "Reports" },
  { to: "/library", label: "Library" },
  { to: "/data", label: "Data" },
  { to: "/flyers", label: "Flyers" },
  { to: "/newsletters", label: "Newsletters" },
  { to: "/kits", label: "Kits" },
  { to: "/counties", label: "Counties" },
  { to: "/funding-readiness", label: "For Funders" },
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
    applyTheme(next);
    window.localStorage.setItem("bay-evidence-theme", next);
  };

  return (
    <>
      <div className="prime-progress" aria-hidden="true" />
      <header className={`prime-header ${tight ? "is-tight" : ""}`}>
        <div className="prime-masthead mx-auto max-w-7xl px-6">
          <Link to="/" aria-label="Bay Evidence home" className="prime-wordmark">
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
              <MessageSquare size={16} aria-hidden="true" />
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
    <footer className="prime-footer border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-12 text-sm">
        {/* Public-service 2-1-1 Shelter Flyer bar placed at footer */}
        <section
          aria-labelledby="footer-oakland-211-heading"
          className="mb-6 flex flex-col justify-between gap-6 border border-border bg-card p-6 lg:flex-row lg:items-center"
        >
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <a
              href="/downloads/bay-evidence-oakland-211-shelter-resources.pdf"
              download="Bay_Evidence_Oakland_211_Shelter_Resources_Flyer.pdf"
              className="hidden shrink-0 border border-border sm:block"
              aria-label="Download Oakland 2-1-1 Shelter Resources Flyer PDF"
            >
              <img
                src="/images/bay-evidence-oakland-211-shelter-resources.jpg"
                alt="Oakland 2-1-1 Shelter Resources Flyer preview"
                width={64}
                height={82}
                loading="lazy"
                className="h-20 w-16 object-cover"
              />
            </a>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
                Public-service flyer · Oakland &amp; Alameda County
              </div>
              <h2 id="footer-oakland-211-heading" className="mt-1 font-serif text-2xl">
                Need shelter or local assistance in Oakland? Call{" "}
                <a href="tel:211" className="underline">
                  2-1-1
                </a>{" "}
                (24/7, free &amp; confidential)
              </h2>
              <p className="prime-footer-muted mt-1 max-w-2xl text-xs leading-relaxed">
                Confirm hours and availability before traveling; call 911 for immediate danger.
                Print our 1-page Oakland 2-1-1 flyer, 1-page Three-County Route Card, or 76-page
                Survival Guide for outreach boards and clinics.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="/downloads/bay-evidence-oakland-211-shelter-resources.pdf"
              download="Bay_Evidence_Oakland_211_Shelter_Resources_Flyer.pdf"
              type="application/pdf"
              className="inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              <FileDown size={15} aria-hidden="true" />
              Download 2-1-1 Shelter Flyer (PDF)
            </a>
            <Link
              to="/flyers"
              className="inline-flex items-center border border-border px-4 py-2.5 text-xs font-semibold hover:border-primary"
            >
              All flyers &amp; 76-p. guide →
            </Link>
          </div>
        </section>

        {LATEST_NEWSLETTER ? (
          <section
            aria-labelledby="footer-newsletter-heading"
            className="mb-12 flex flex-col justify-between gap-6 border border-border bg-card p-6 lg:flex-row lg:items-center"
          >
            <div className="flex min-w-0 flex-1 items-start gap-4">
              <img
                src={LATEST_NEWSLETTER.coverUrl}
                alt=""
                width={64}
                height={83}
                loading="lazy"
                className="hidden h-20 w-16 shrink-0 border border-border object-cover object-top sm:block"
              />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
                  Monthly newsletter · {LATEST_NEWSLETTER.periodLabel}
                </div>
                <h2 id="footer-newsletter-heading" className="mt-1 font-serif text-2xl">
                  {LATEST_NEWSLETTER.headline}
                </h2>
                <p className="prime-footer-muted mt-1 max-w-2xl text-xs leading-relaxed">
                  {LATEST_NEWSLETTER.summary}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={LATEST_NEWSLETTER.pdfUrl}
                download={newsletterDownloadName(LATEST_NEWSLETTER)}
                type="application/pdf"
                className="inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <FileDown size={15} aria-hidden="true" />
                Download newsletter (PDF, {LATEST_NEWSLETTER.pages} pages)
              </a>
              <Link
                to="/newsletters"
                className="inline-flex items-center border border-border px-4 py-2.5 text-xs font-semibold hover:border-primary"
              >
                All issues →
              </Link>
            </div>
          </section>
        ) : null}

        <div className="grid gap-10 md:grid-cols-[1.15fr_.85fr_.9fr_.9fr]">
          <div>
            <img
              src="/brand/bay-evidence-mark-transparent.svg"
              alt="Bay Evidence emblem"
              width={320}
              height={320}
              loading="lazy"
              className="prime-footer-mark"
            />
            <div className="font-serif text-3xl font-semibold">Bay Evidence</div>
            <p className="prime-footer-muted mt-3 max-w-xl leading-relaxed">
              Independent investigative research, public records, data, and accountability reporting
              on homelessness, housing instability, displacement, and public systems in the San
              Francisco Bay Area.
            </p>
            <p className="prime-footer-muted mt-4 font-mono text-[10px] uppercase tracking-[.14em]">
              Bay Evidence · West Oakland, CA · Published by Pure
              Street™
            </p>
            <a className="mt-4 inline-block font-semibold" href={`mailto:${EDITORIAL_EMAIL}`}>
              {EDITORIAL_EMAIL}
            </a>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">
              Trust &amp; standards
            </div>
            <nav className="prime-footer-muted mt-4 grid gap-2" aria-label="Publication policies">
              <Link to="/about-contact">About, masthead &amp; contact</Link>
              <Link to="/standards">Editorial standards</Link>
              <Link to="/methodology">Methodology</Link>
              <Link to="/corrections">Corrections &amp; advisories</Link>
              <Link to="/tips">Send a tip</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
            </nav>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.16em]">
              Grants, governance &amp; kits
            </div>
            <nav
              className="prime-footer-muted mt-4 grid gap-2"
              aria-label="Governance and distribution links"
            >
              <Link to="/funding-readiness">Grant readiness &amp; policies</Link>
              <Link to="/newsroom">Newsroom desk</Link>
              <Link to="/flyers">Flyers &amp; survival guide</Link>
              <Link to="/help-now">Help Tonight (low-data)</Link>
              <Link to="/newsletters">Newsletters &amp; digests</Link>
              <Link to="/kits">Outreach, civic &amp; funder kits</Link>
              <Link to="/students">Student &amp; civic research hub</Link>
              <a href="/documents/bay-evidence-governance-and-funding-packet-2026.pdf" download>
                Download policy packet (PDF) ↓
              </a>
              <a
                href="https://github.com/MysticQuestion/bay-evidence-hub/tree/main/docs/funding"
                target="_blank"
                rel="noopener noreferrer"
              >
                Public policy repo (GitHub) ↗
              </a>
              <a href={SUPPORT_URL}>Funder &amp; fiscal-sponsor inquiries ↗</a>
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
              <Link to="/news">News archive</Link>
              <Link to="/library">Evidence library</Link>
              <Link to="/documents">Primary documents</Link>
              <Link to="/follow-the-money">Follow the Money · spending ledger</Link>
              <Link to="/timeline">Chronology</Link>
              <Link to="/changes">Changes</Link>
              <Link to="/citizens-transparency">Citizens Transparency project</Link>
            </nav>
            <p className="prime-footer-muted mt-5 text-xs leading-relaxed">
              Initial reporting geography: Alameda, San Francisco, and Contra Costa counties. Source
              depth varies by county and is disclosed rather than implied to be uniform.
            </p>
          </div>
        </div>

        <div className="prime-footer-muted mt-10 flex flex-wrap justify-between gap-3 border-t border-current pt-5 font-mono text-[10px] uppercase tracking-[.12em]">
          <span>© {new Date().getFullYear()} Bay Evidence · West Oakland, California</span>
          <span>
            No display advertising · Direct support is not represented as 501(c)(3) tax-deductible
          </span>
        </div>
      </div>
    </footer>
  );
}
