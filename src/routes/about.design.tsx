import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import {
  EvidenceBadgeExplicit,
  FreshnessPill,
  QualityPill,
  TierPill,
} from "@/components/evidence-badge";

export const Route = createFileRoute("/about/design")({
  head: () => ({
    meta: [
      { title: "Design constitution · Bay Evidence" },
      {
        name: "description",
        content:
          "Civic Editorial Modernism — the design constitution governing Bay Evidence. Principles, palette, typography, evidence badges, and the governance rollout schedule.",
      },
      { property: "og:title", content: "Design constitution · Bay Evidence" },
      {
        property: "og:description",
        content:
          "How Bay Evidence is designed: newsroom rules, research-institute restraint, and public-records legibility.",
      },
    ],
  }),
  component: DesignConstitutionPage,
});

function DesignConstitutionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Design constitution"
        title="Civic Editorial Modernism"
        lede="The rules governing every visual and interaction decision on this site. Positioned at the intersection of investigative newsroom, research institute, public-records reading room, and urban data observatory."
      />
      <div className="mx-auto max-w-4xl px-6 py-10 text-[15px] leading-relaxed">
        <section className="rule-bottom pb-8">
          <h2 className="font-serif text-2xl">Principles</h2>
          <ul className="mt-4 space-y-2 text-foreground/90">
            <li><strong className="text-foreground">Evidence over ornament.</strong> Every visible number links to its primary source.</li>
            <li><strong className="text-foreground">Restraint is the aesthetic.</strong> No gradients, glassmorphism, decorative blobs, or generic SaaS feature cards.</li>
            <li><strong className="text-foreground">Hairlines, not shadows.</strong> Structure via 1px rules and vertical rhythm.</li>
            <li><strong className="text-foreground">Type carries the voice.</strong> Serif for claims, sans for chrome, mono for provenance.</li>
            <li><strong className="text-foreground">Non-color status.</strong> Every status pill carries a glyph and a label; color reinforces, never conveys.</li>
            <li><strong className="text-foreground">Motion budget ≤ 150ms.</strong> Respect <code className="font-mono text-xs">prefers-reduced-motion</code>.</li>
            <li><strong className="text-foreground">Accessibility floor: WCAG 2.2 AA.</strong> Visible focus, ≥44px tap targets.</li>
          </ul>
        </section>

        <section className="rule-bottom py-8">
          <h2 className="font-serif text-2xl">Palette</h2>
          <p className="mt-2 text-muted-foreground">
            Warm paper, near-black ink, graphite. <span className="text-brick">Brick</span> is the only accent.
            Slate blue is a secondary data color, used sparingly for second-series lines — never for CTAs.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-4">
            {[
              { name: "Paper", var: "--paper" },
              { name: "Ink", var: "--ink" },
              { name: "Brick", var: "--brick" },
              { name: "Slate blue", var: "--slate-blue" },
            ].map((s) => (
              <div key={s.var} className="catalog-card">
                <div
                  className="h-12 w-full rounded-sm border border-border"
                  style={{ background: `var(${s.var})` }}
                  aria-hidden="true"
                />
                <div className="mt-2 font-mono text-xs text-muted-foreground">{s.var}</div>
                <div className="text-sm">{s.name}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="rule-bottom py-8">
          <h2 className="font-serif text-2xl">Typography</h2>
          <div className="mt-4 space-y-3">
            <div><span className="small-caps text-xs text-muted-foreground">Serif · Source Serif 4</span><div className="font-serif text-2xl">Homelessness data, programs, and reporting.</div></div>
            <div><span className="small-caps text-xs text-muted-foreground">Sans · Inter</span><div className="text-base">Interface chrome, body copy, form labels.</div></div>
            <div><span className="small-caps text-xs text-muted-foreground">Mono · JetBrains Mono</span><div className="font-mono text-sm">SRC-HUD-AHAR · 2024-09-01 · retrieved 2026-07-08</div></div>
          </div>
        </section>

        <section className="rule-bottom py-8">
          <h2 className="font-serif text-2xl">Evidence badges</h2>
          <p className="mt-2 text-muted-foreground">
            Muted by default, always with a glyph + text label. Tier, freshness, and quality
            appear together on every card. Detail views add the full provenance footer.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <TierPill tier="A" size="md" />
            <TierPill tier="C" size="md" />
            <FreshnessPill state="CURRENT" size="md" />
            <FreshnessPill state="OVERDUE" size="md" />
            <FreshnessPill state="UNKNOWN_CADENCE" size="md" />
            <QualityPill state="VERIFIED" size="md" />
            <QualityPill state="CONTESTED" size="md" />
            <QualityPill state="PENDING_REVIEW" size="md" />
          </div>
          <div className="mt-4">
            <span className="small-caps text-xs text-muted-foreground">Composite</span>
            <div className="mt-1">
              <EvidenceBadgeExplicit tier="A" freshness="CURRENT" quality="VERIFIED" size="md" />
            </div>
          </div>
        </section>

        <section className="py-8">
          <h2 className="font-serif text-2xl">Governance rollout</h2>
          <p className="mt-2 text-foreground/90">
            New evidence / freshness fields on the <code className="font-mono text-xs">Source</code> type are
            <strong> optional</strong> today. The validator emits per-record warnings and CI passes.
            On <strong>2027-01-01</strong>, missing fields hard-fail CI. Records without governance
            metadata render a neutral <em>Pending review</em> / <em>Unknown cadence</em> badge —
            never a fabricated value.
          </p>
        </section>
      </div>
    </>
  );
}
