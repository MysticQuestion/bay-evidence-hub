import { ArrowRight, CheckCircle2, Download, FileText } from "lucide-react";
import { useId, useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import { downloadGuide } from "@/lib/cti-response-boundaries-pdf";

type Status = "idle" | "submitting" | "unlocked";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const READOUT = [
  ["36", "boundary categories"],
  ["Yes", "practical allowed alternatives"],
  ["Appendix", "public-source notes"],
] as const;

export function CtiFieldGuide() {
  const emailId = useId();
  const consentId = useId();
  const honeypotId = useId();

  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (company.trim() !== "") {
      setError("Submission could not be processed.");
      return;
    }

    const normalized = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalized) || normalized.length > 320) {
      setError("Enter a valid email address.");
      return;
    }
    if (!consent) {
      setError("Please confirm consent before downloading.");
      return;
    }

    setStatus("submitting");

    const params = new URLSearchParams(window.location.search);
    let signupOk = false;

    if (import.meta.env["VITE_SUPABASE_URL"] && import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"]) {
      try {
        const { error: insertError } = await supabase.from("cti_download_leads").insert({
          email: normalized,
          consent: true,
          consent_version: "cti-lead-magnet-v1",
          source: "cti-response-boundaries-pdf",
          landing_path: "/citizens-transparency",
          utm_source: params.get("utm_source"),
          utm_medium: params.get("utm_medium"),
          utm_campaign: params.get("utm_campaign"),
          referrer: document.referrer || null,
        });
        if (!insertError || insertError.code === "23505") {
          signupOk = true;
        }
      } catch {
        signupOk = false;
      }
    }

    if (!signupOk) {
      try {
        const res = await fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: normalized,
            topics: ["monthly_digest", "major_investigations"],
            role: "CTI Field Guide Reader",
            consent: true,
            sourcePath: "/citizens-transparency",
          }),
        });
        if (res.ok) signupOk = true;
      } catch {
        signupOk = false;
      }
    }

    if (!signupOk) {
      setStatus("idle");
      setError("We could not complete the signup just now. Please try again.");
      return;
    }

    setStatus("unlocked");
    try {
      window.localStorage.setItem("cti-guide-unlocked", "cti-lead-magnet-v1");
    } catch {
      /* storage unavailable; not required */
    }
    downloadGuide();
  };

  return (
    <section
      id="field-guide"
      aria-labelledby="cti-field-guide-title"
      className="border-y border-border bg-[var(--stone-ink)] text-[var(--stone-paper)]"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.15fr_.85fr] lg:items-start">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[.22em] text-[var(--stone-rust-light)]">
            CTI field guide
          </div>
          <h2
            id="cti-field-guide-title"
            className="mt-4 max-w-2xl font-serif text-4xl leading-[1.03] !text-[var(--stone-paper)] sm:text-5xl"
          >
            AI Response Boundaries: A Practical Map
          </h2>
          <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-[var(--stone-paper)]/85">
            A 27-page reference to the rules that shape what advanced AI systems will refuse,
            restrict, qualify, or permit — with 36 practical categories, request-handling examples,
            and governing-source notes.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[.16em] text-[var(--stone-paper)]/60">
            Free PDF · 27 pages · Citizens Transparency Institute
          </p>

          <dl className="mt-8 grid gap-px border border-[var(--stone-paper)]/20 bg-[var(--stone-paper)]/20 sm:grid-cols-3">
            {READOUT.map(([value, label]) => (
              <div key={label} className="bg-[var(--stone-ink)] px-5 py-4">
                <dt className="font-serif text-2xl">{value}</dt>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-[.14em] text-[var(--stone-paper)]/60">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="border border-[var(--stone-paper)]/25 p-6 sm:p-7">
          {status === "unlocked" ? (
            <div className="space-y-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-[var(--stone-rust-light)]">
                <CheckCircle2 size={15} aria-hidden="true" /> Unlocked
              </div>
              <p aria-live="polite" className="text-sm leading-relaxed text-[var(--stone-paper)]/85">
                Your download has started. You are on the CTI list for research updates and
                occasional Bay Evidence announcements.
              </p>
              <button
                type="button"
                onClick={downloadGuide}
                className="inline-flex min-h-11 items-center gap-2 border border-[var(--stone-paper)] px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stone-rust-light)] hover:bg-[var(--stone-paper)] hover:text-[var(--stone-ink)]"
              >
                <Download size={15} aria-hidden="true" /> Download again
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-[var(--stone-paper)]/60">
                <FileText size={15} aria-hidden="true" /> Get the guide
              </div>

              <div>
                <label htmlFor={emailId} className="block text-sm font-semibold">
                  Email address
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full border border-[var(--stone-paper)]/35 bg-transparent px-3 py-2.5 text-base text-[var(--stone-paper)] placeholder:text-[var(--stone-paper)]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stone-rust-light)]"
                  placeholder="you@example.org"
                />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor={honeypotId}>Company</label>
                <input
                  id={honeypotId}
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                />
              </div>

              <div className="flex gap-3">
                <input
                  id={consentId}
                  name="consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--stone-rust-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stone-rust-light)]"
                />
                <label htmlFor={consentId} className="text-sm leading-relaxed text-[var(--stone-paper)]/85">
                  I agree to receive CTI research updates and occasional Bay Evidence
                  announcements.{" "}
                  <a
                    href="/privacy"
                    className="underline underline-offset-4 hover:text-[var(--stone-rust-light)]"
                  >
                    Privacy
                  </a>
                </label>
              </div>

              <p aria-live="polite" className="min-h-5 text-sm text-[var(--stone-rust-light)]">
                {error}
              </p>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-[var(--stone-paper)] bg-[var(--stone-paper)] px-4 py-2 text-sm font-semibold text-[var(--stone-ink)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stone-rust-light)] disabled:opacity-60 hover:bg-transparent hover:text-[var(--stone-paper)] motion-reduce:transition-none"
              >
                {status === "submitting" ? "Working…" : "Join the list & download PDF"}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
