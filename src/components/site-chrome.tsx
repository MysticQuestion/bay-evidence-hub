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
  { to: "/resources", label: "Resources (EN/ES)" },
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
        {/* Global Bilingual Public Resource Center, Flyers (EN/ES) & 3-County Map bar at footer of every page */}
        <section
          aria-labelledby="footer-public-resources-heading"
          className="mb-12 flex flex-col justify-between gap-6 border border-border bg-card p-6 lg:flex-row lg:items-center"
        >
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <Link
              to="/resources"
              className="hidden shrink-0 border border-border sm:block"
              aria-label="Open Bilingual Public Resource Center and Three-County Map"
            >
              <img
                src="/images/bay-evidence-oakland-211-shelter-resources.jpg"
                alt="Bay Evidence bilingual public-service flyers preview"
                width={64}
                height={82}
                loading="lazy"
                className="h-20 w-16 object-cover"
              />
            </Link>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
                Bilingual Public Resource Center (EN / ES) · Alameda · Contra Costa · San Francisco
              </div>
              <h2 id="footer-public-resources-heading" className="mt-1 font-serif text-2xl">
                Public resources, bilingual flyers (English &amp; Español) &amp; interactive county
                map —{" "}
                <a href="tel:211" className="underline">
                  2-1-1
                </a>{" "}
                /{" "}
                <a href="tel:311" className="underline">
                  3-1-1
                </a>
              </h2>
              <p className="prime-footer-muted mt-1 max-w-3xl text-xs leading-relaxed">
                Access all categorized Bay Evidence flyers and field manuals in English and Spanish,
                official county social-service webpages (SSA, EHSD, SF HSA), and our interactive
                three-county resource map with addresses, phone numbers, and main points of contact.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              <FileDown size={15} aria-hidden="true" />
              Resource Center &amp; Flyers (EN / ES) →
            </Link>
            <a
              href="/resources#county-map"
              className="inline-flex items-center border border-border bg-background px-3.5 py-2.5 text-xs font-semibold hover:border-primary"
            >
              Interactive 3-County Map →
            </a>
            <a
              href="/resources#county-social-services"
              className="inline-flex items-center border border-border bg-background px-3.5 py-2.5 text-xs font-semibold hover:border-primary"
            >
              County Social Services →
            </a>
          </div>
        </section>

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
              Public resources, grants &amp; kits
            </div>
            <nav
              className="prime-footer-muted mt-4 grid gap-2"
              aria-label="Governance and distribution links"
            >
              <Link to="/resources" className="font-semibold text-brick">
                Public resources, flyers (EN/ES) &amp; map
              </Link>
              <a href="/resources#county-social-services">County social-service portals</a>
              <a href="/resources#county-map">Interactive 3-county resource map</a>
              <Link to="/flyers">Flyers &amp; survival guide</Link>
              <Link to="/help-now">Help Tonight (low-data)</Link>
              <Link to="/funding-readiness">Grant readiness &amp; policies</Link>
              <Link to="/newsroom">Newsroom desk</Link>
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
