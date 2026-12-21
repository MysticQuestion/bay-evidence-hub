import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/help-now")({
  head: () => ({
    meta: [
      {
        title:
          "Help Tonight (Low-Bandwidth Shelter & Rights Card) · Bay Evidence",
      },
      {
        name: "description",
        content:
          "Fast, low-data emergency shelter numbers, warming-center access, ADA accommodation scripts, and encampment-sweep property documentation checklists for Alameda, Contra Costa, and San Francisco counties.",
      },
    ],
  }),
  component: HelpNowPage,
});

const COUNTY_CARDS = [
  {
    county: "Alameda County (Oakland, Berkeley, Hayward, Fremont)",
    primaryCallLabel: "Call 2-1-1 (24/7 Shelter & Crisis Referral)",
    primaryTel: "211",
    secondaryCallLabel: "Text your 5-digit ZIP code to 898211",
    secondarySms: "898211",
    accessPoints: [
      "Oakland / North County Coordinated Entry & Housing Resource Centers: ask 2-1-1 for today's drop-in hours before traveling.",
      "Winter & inclement-weather warming shelters activate during cold/storm nights in Oakland, Berkeley, Alameda, and Livermore—confirm same-day bed openings via 2-1-1.",
      "Domestic violence 24/7 confidential safe-house referrals: ask 2-1-1 for Ruby's Place, Building Futures, SAVE, or A Safe Place.",
    ],
  },
  {
    county: "Contra Costa County (Richmond, Concord, Antioch, Martinez)",
    primaryCallLabel: "Call 2-1-1 or CORE Outreach (800-808-6444)",
    primaryTel: "800-808-6444",
    secondaryCallLabel: "Text HOPE to 20121 (Contra Costa Crisis Center)",
    secondarySms: "20121",
    accessPoints: [
      "CORE Homeless Outreach (24/7 dispatch via 2-1-1 or 800-808-6444) connects unsheltered residents directly to CARE Centers, warming centers, and emergency beds.",
      "Walk-in CARE Centers operate in Richmond (GRIP), Walnut Creek (Trinity Center), and East County—call 2-1-1 first to confirm shower, meal, and intake hours.",
      "Seasonal warming centers (including Antioch and Concord activations): confirm nightly opening triggers through 2-1-1.",
    ],
  },
  {
    county: "San Francisco (Adults, Families, Youth)",
    primaryCallLabel: "Call 3-1-1 or SF Adult Shelter Access (628-652-8000)",
    primaryTel: "628-652-8000",
    secondaryCallLabel: "SF Family Access Point / Emergency Shelter (415-355-7445)",
    secondaryTel: "415-355-7445",
    accessPoints: [
      "Single adults: check shelter waitlist & same-day reservation instructions via 3-1-1 or SF HSH Access Points (628-652-8000).",
      "Families with children & pregnant residents: contact Central City / Mission / Bayview Family Access Points to request emergency family shelter.",
      "Youth ages 18–24: Youth Access Points (Larkin Street / Huckleberry / Lyric) provide dedicated TAY shelter and navigation.",
    ],
  },
] as const;

const DENIAL_AND_ADA_QUESTIONS = [
  "Can you check whether an inclement-weather, overflow, or medical-respite bed is open tonight, or place me on today's waitlist with a confirmation number?",
  "I have a disability / medical condition and am requesting a reasonable accommodation under the ADA (for example: a bottom bunk, quiet/accessible area, mobility equipment space, refrigeration for medication, or keeping my service animal).",
  "If no bed is available here tonight, which warming center, safe-parking lot, or drop-in CARE/HRC site is accepting walk-ins right now, and is transit assistance available?",
  "Can you give me the written reason for denial and the name or phone number for the program's grievance / ombuds contact?",
  "Please record this shelter request in Coordinated Entry / HMIS so my outreach worker can verify that I sought placement today.",
] as const;

const SWEEP_DOCUMENTATION_STEPS = [
  "Check for posted written notice: photograph any posted clearance sign with its date, time, agency name, and stated geographic boundary.",
  "Protect critical essentials first: keep IDs, birth certificates, EBT/Medi-Cal cards, phones/chargers, court papers, and prescription medications on your person.",
  "Request property storage & a written claim receipt: if municipal or Caltrans crews bag belongings, ask for the bag tag number, storage facility address, phone number, and retrieval window (typically 60–90 days under local policies).",
  "Request written record of any shelter offer: if an official reports that shelter was offered, ask for the specific facility name, address, bed confirmation, and whether pets, partners, or wheelchairs can actually be accommodated there.",
  "Document peacefully from a safe distance: note date, time, department or vehicle numbers, and contact local legal aid (Bay Area Legal Aid: 800-551-5554; East Bay Community Law Center; Coalition on Homelessness SF) if essential property or medical gear was discarded.",
] as const;

function HelpNowPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="border-2 border-[var(--brick)] bg-[var(--brick-dim)] p-4 text-sm">
        <strong>Immediate life-threatening emergency:</strong> Call{" "}
        <a href="tel:911" className="font-bold underline">
          911
        </a>
        . <strong>24/7 Suicide &amp; Mental Health Crisis Lifeline:</strong> Call
        or text{" "}
        <a href="tel:988" className="font-bold underline">
          988
        </a>
        .
      </div>

      <header className="mt-6 border-b-2 border-[var(--stone-ink)] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
            Low-bandwidth &amp; low-battery mode · Text-only fast load
          </span>
          <div className="flex gap-2 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="border border-primary px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Print 1-Sheet Card
            </button>
            <Link
              to="/get-help"
              className="border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:border-primary"
            >
              Full Directory →
            </Link>
          </div>
        </div>
        <h1 className="mt-3 font-serif text-3xl leading-tight sm:text-5xl">
          Help Tonight: Three-County Shelter Access &amp; Rights Pocket Card
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Built for weak cellular signal, low battery, and street-outreach
          clipboards across Alameda, Contra Costa, and San Francisco counties.
          Bay Evidence is an independent newsroom, not a shelter operator—always
          call first to verify tonight&apos;s bed availability and hours.
        </p>
      </header>

      {/* 1. One-Tap County Triage */}
      <section aria-labelledby="tonight-numbers-heading" className="mt-8 space-y-5">
        <h2 id="tonight-numbers-heading" className="font-serif text-2xl">
          1. Call or text first (free, 24/7)
        </h2>

        {COUNTY_CARDS.map((card) => (
          <article
            key={card.county}
            className="border border-border border-t-2 border-t-[var(--brick)] bg-[var(--stone-paper-light)] p-5"
          >
            <h3 className="font-serif text-xl font-semibold">{card.county}</h3>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={`tel:${card.primaryTel.replaceAll("-", "")}`}
                className="inline-flex min-h-11 items-center border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                {card.primaryCallLabel}
              </a>
              {"secondaryTel" in card && card.secondaryTel ? (
                <a
                  href={`tel:${card.secondaryTel.replaceAll("-", "")}`}
                  className="inline-flex min-h-11 items-center border border-border bg-card px-4 py-2 text-sm font-semibold hover:border-primary"
                >
                  {card.secondaryCallLabel}
                </a>
              ) : null}
              {"secondarySms" in card && card.secondarySms ? (
                <a
                  href={`sms:${card.secondarySms}`}
                  className="inline-flex min-h-11 items-center border border-border bg-card px-4 py-2 text-sm font-semibold hover:border-primary"
                >
                  {card.secondaryCallLabel}
                </a>
              ) : null}
            </div>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-foreground/85">
              {card.accessPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* 2. If Turned Away / ADA Accommodation Script */}
      <section
        aria-labelledby="denial-script-heading"
        className="mt-10 border border-border bg-card p-5 sm:p-6"
      >
        <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
          Pocket Checklist A · Shelter Intake &amp; Disability Rights
        </div>
        <h2 id="denial-script-heading" className="mt-1.5 font-serif text-2xl">
          2. Five things to ask if turned away or requesting an ADA accommodation
        </h2>
        <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-foreground/90">
          {DENIAL_AND_ADA_QUESTIONS.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </section>

      {/* 3. Encampment Clearance & Property Storage Checklist */}
      <section
        aria-labelledby="sweep-rights-heading"
        className="mt-8 border border-border bg-card p-5 sm:p-6"
      >
        <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
          Pocket Checklist B · Encampment Operations &amp; Property Protection
        </div>
        <h2 id="sweep-rights-heading" className="mt-1.5 font-serif text-2xl">
          3. Protecting IDs, medications, and belongings during a camp clearance
        </h2>
        <p className="mt-2 text-xs text-muted-foreground">
          Practical documentation steps—informational public-interest reference,
          not individualized legal advice.
        </p>
        <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-foreground/90">
          {SWEEP_DOCUMENTATION_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {/* 4. Printable PDFs */}
      <section
        aria-labelledby="offline-pdfs-heading"
        className="mt-8 border-t-2 border-[var(--stone-ink)] pt-6 print:hidden"
      >
        <h2 id="offline-pdfs-heading" className="font-serif text-xl">
          Save offline PDFs before battery drops
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <a
            href="/downloads/bay-evidence-oakland-211-shelter-resources.pdf"
            download
            className="border border-border bg-[var(--stone-paper-light)] p-3.5 text-xs font-semibold hover:border-primary"
          >
            Oakland 2-1-1 Flyer (1p PDF, 603 KB) ↓
          </a>
          <a
            href="/downloads/bay-evidence-shelter-emergency-quick-start-card-2026.pdf"
            download
            className="border border-border bg-[var(--stone-paper-light)] p-3.5 text-xs font-semibold hover:border-primary"
          >
            3-County Route Card (1p PDF, 82 KB) ↓
          </a>
          <a
            href="/downloads/bay-evidence-homelessness-and-shelter-survival-guide-2026.pdf"
            download
            className="border border-border bg-[var(--stone-paper-light)] p-3.5 text-xs font-semibold hover:border-primary"
          >
            Full Survival Guide (76p PDF, 1.5 MB) ↓
          </a>
        </div>
      </section>
    </main>
  );
}
