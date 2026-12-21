import { useId, useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPIC_OPTIONS = [
  {
    id: "monthly_digest",
    label: "Monthly Evidence Digest Letter",
    detail: "1st of each month · Full ledger reconciliation & policy scoreboard",
  },
  {
    id: "major_investigations",
    label: "Major Investigations & Fiscal Audits",
    detail: "Immediate release alerts when new primary-record briefs publish",
  },
  {
    id: "weekly_synthesis",
    label: "Weekly Three-County Evidence Synthesis",
    detail: "Sunday summaries covering Alameda, Contra Costa & San Francisco",
  },
  {
    id: "shelter_flyers",
    label: "Updated 2-1-1 Flyers & Survival Guides",
    detail: "Alerts for outreach teams, libraries & clinics when print PDFs update",
  },
] as const;

const ROLE_OPTIONS = [
  "Community member / tenant",
  "Outreach worker / service provider",
  "Academic or policy researcher",
  "Student / educator",
  "Public-agency or legislative staff",
  "Journalist",
  "Grantmaker / philanthropy",
] as const;

interface NewsletterSignupCardProps {
  sourcePath?: string;
  compact?: boolean;
}

export function NewsletterSignupCard({
  sourcePath = "/newsletters",
  compact = false,
}: NewsletterSignupCardProps) {
  const emailId = useId();
  const roleId = useId();
  const consentId = useId();
  const honeypotId = useId();

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [topics, setTopics] = useState<string[]>([
    "monthly_digest",
    "major_investigations",
  ]);
  const [consent, setConsent] = useState(true);
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [relayUrl, setRelayUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const toggleTopic = (id: string) => {
    setTopics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const normalized = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalized) || normalized.length > 320) {
      setError("Enter a valid email address.");
      return;
    }
    if (topics.length === 0) {
      setError("Select at least one release list.");
      return;
    }
    if (!consent) {
      setError("Confirm consent to receive Bay Evidence release updates.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: normalized,
          topics,
          role,
          consent,
          company,
          sourcePath,
        }),
      });
      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        mode?: string;
        mailtoFallback?: string;
      };

      if (!res.ok || !payload.ok) {
        setStatus("idle");
        setError(payload.error || "Could not complete signup right now.");
        return;
      }

      if (payload.mode === "direct_relay" && payload.mailtoFallback) {
        setRelayUrl(payload.mailtoFallback);
        // Also trigger direct mail relay seamlessly
        window.location.href = payload.mailtoFallback;
      }
      setStatus("done");
    } catch {
      setStatus("idle");
      setError("Network error while submitting. Please try again.");
    }
  };

  return (
    <section
      aria-labelledby={`${emailId}-heading`}
      className="border border-border border-t-2 border-t-[var(--brick)] bg-[var(--stone-paper-light)] p-6 md:p-8"
    >
      <div
        className={
          compact
            ? "space-y-6"
            : "grid gap-8 lg:grid-cols-[1.05fr_1.15fr] lg:items-start"
        }
      >
        <div>
          <div className="small-caps text-xs text-brick">
            Direct release distribution · Zero ad tracking
          </div>
          <h2
            id={`${emailId}-heading`}
            className="mt-2 font-serif text-2xl leading-tight md:text-3xl"
          >
            Subscribe to the Monthly Evidence Letter &amp; Major Investigations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Receive source-linked Monthly Evidence Digest Letters on the 1st of
            each month, immediate alerts when major Follow-the-Money
            investigations publish, and optional Sunday three-county syntheses or
            updated 2-1-1 shelter flyers. Addresses are never sold, shared, or
            tracked with advertising pixels.
          </p>

          <div className="mt-5 flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-wider">
            <a
              href="/news.xml"
              className="border border-border px-3 py-1.5 hover:border-primary"
            >
              Newsroom RSS (/news.xml) ↗
            </a>
            <a
              href="/changes.xml"
              className="border border-border px-3 py-1.5 hover:border-primary"
            >
              Changes RSS (/changes.xml) ↗
            </a>
          </div>
        </div>

        <div className="border border-border bg-card p-5 md:p-6">
          {status === "done" ? (
            <div className="space-y-3" aria-live="polite">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brick">
                <CheckCircle2 size={16} aria-hidden="true" />
                Subscription recorded
              </div>
              <h3 className="font-serif text-2xl">
                Thank you for joining the Bay Evidence release list.
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Registered <strong>{email.trim().toLowerCase()}</strong> for{" "}
                <strong>{topics.length}</strong> selected briefing{" "}
                {topics.length === 1 ? "stream" : "streams"}.
              </p>
              {relayUrl ? (
                <p className="border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                  If your email app opened a pre-addressed confirmation message
                  to <strong>editor@bayevidence.com</strong>, press Send to
                  complete direct desk verification, or{" "}
                  <a href={relayUrl} className="font-semibold text-brick underline">
                    click here to send confirmation
                  </a>
                  .
                </p>
              ) : null}
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setRelayUrl(null);
                }}
                className="mt-2 border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider hover:border-primary"
              >
                Update preferences
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">
                <Mail size={14} aria-hidden="true" />
                Email Release List Sign-Up
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={emailId}
                    className="block font-mono text-[11px] uppercase tracking-wider"
                  >
                    Email address *
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.org"
                    className="mt-1.5 w-full border border-border bg-background px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor={roleId}
                    className="block font-mono text-[11px] uppercase tracking-wider"
                  >
                    Reader role (optional)
                  </label>
                  <select
                    id={roleId}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1.5 w-full border border-border bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Select affiliation…</option>
                    {ROLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor={honeypotId}>Company</label>
                <input
                  id={honeypotId}
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <fieldset>
                <legend className="font-mono text-[11px] uppercase tracking-wider">
                  Select briefings to receive
                </legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {TOPIC_OPTIONS.map((opt) => {
                    const checked = topics.includes(opt.id);
                    return (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-start gap-2.5 border p-2.5 text-xs transition ${
                          checked
                            ? "border-[var(--brick)] bg-[var(--brick-dim)]"
                            : "border-border bg-background"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTopic(opt.id)}
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--brick)]"
                        />
                        <span>
                          <span className="block font-semibold text-foreground">
                            {opt.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                            {opt.detail}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <label
                htmlFor={consentId}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground"
              >
                <input
                  id={consentId}
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--brick)]"
                />
                <span>
                  I agree to receive the selected Bay Evidence briefings and
                  release notices. Unsubscribe anytime in one click.{" "}
                  <a href="/privacy" className="underline">
                    Privacy policy
                  </a>
                </span>
              </label>

              {error ? (
                <p aria-live="polite" className="text-xs font-semibold text-brick">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-primary bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
              >
                {status === "submitting"
                  ? "Registering…"
                  : "Join Bay Evidence Release List"}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
